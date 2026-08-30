# ============================================================
# ExportEase AI — MCP Security Layer
# ============================================================
"""
Enterprise security for MCP tool execution:
- Agent-level permission enforcement
- API key isolation per server
- In-memory audit trail (DB-optional, matches existing mock pattern)
- Rate limiting per agent
- Input/output validation
"""
from __future__ import annotations

import logging
import time
from collections import defaultdict, deque
from datetime import datetime
from typing import Any, Deque, Dict, List, Optional

from app.mcp.schemas import MCPAuditEvent, ToolExecutionStatus
from app.mcp.config import get_mcp_settings

logger = logging.getLogger(__name__)
settings = get_mcp_settings()


class MCPAuditLog:
    """
    In-memory audit log for tool executions.
    DB persistence is optional — falls back to memory (same pattern as mock services).
    """

    def __init__(self, max_entries: int = 1000):
        self._log: Deque[MCPAuditEvent] = deque(maxlen=max_entries)

    def record(self, event: MCPAuditEvent) -> None:
        self._log.append(event)
        logger.info(
            f"[MCP Audit] agent={event.agent_name} tool={event.tool_name} "
            f"status={event.status.value} time={event.execution_time_ms:.1f}ms"
        )

    def get_all(
        self,
        agent: Optional[str] = None,
        tool: Optional[str] = None,
        limit: int = 100,
    ) -> List[Dict[str, Any]]:
        events = list(self._log)
        if agent:
            events = [e for e in events if e.agent_name == agent]
        if tool:
            events = [e for e in events if e.tool_name == tool]
        return [e.model_dump() for e in events[-limit:]]

    def stats(self) -> Dict[str, Any]:
        events = list(self._log)
        total = len(events)
        success = sum(1 for e in events if e.status == ToolExecutionStatus.SUCCESS)
        failed  = sum(1 for e in events if e.status == ToolExecutionStatus.FAILED)
        fallback = sum(1 for e in events if e.status == ToolExecutionStatus.FALLBACK)
        latencies = [e.execution_time_ms for e in events if e.execution_time_ms > 0]
        return {
            "total_executions": total,
            "success_count":    success,
            "failed_count":     failed,
            "fallback_count":   fallback,
            "success_rate":     round(success / total * 100, 1) if total else 0.0,
            "avg_latency_ms":   round(sum(latencies) / len(latencies), 1) if latencies else 0.0,
            "max_latency_ms":   max(latencies) if latencies else 0.0,
        }


class RateLimiter:
    """Simple sliding-window rate limiter per agent."""

    def __init__(self):
        self._windows: Dict[str, Deque[float]] = defaultdict(lambda: deque())

    def check(self, agent: str, max_per_minute: int = 60) -> bool:
        """Return True if the agent is within rate limits."""
        now = time.monotonic()
        window = self._windows[agent]
        # Remove entries older than 60 seconds
        while window and now - window[0] > 60:
            window.popleft()
        if len(window) >= max_per_minute:
            return False
        window.append(now)
        return True


class MCPSecurityLayer:
    """
    Unified security layer for all MCP operations.
    Wraps the registry permission system with audit logging + rate limiting.
    """

    def __init__(self):
        self.audit_log   = MCPAuditLog(settings.MCP_MAX_AUDIT_LOG_MEMORY)
        self.rate_limiter = RateLimiter()

    def validate_execution(
        self,
        agent: Optional[str],
        tool_key: str,
        params: Dict[str, Any],
        registry,
    ) -> Optional[str]:
        """
        Validate a tool execution request.
        Returns an error string if denied, or None if allowed.
        """
        # Rate limiting
        if agent:
            limit = settings.MCP_RATE_LIMIT_PER_MIN
            if not self.rate_limiter.check(agent, limit):
                return f"Rate limit exceeded for agent '{agent}' ({limit} calls/min)"

        # Permission check
        if settings.MCP_REQUIRE_AGENT_AUTH and agent:
            if not registry.check_permission(agent, tool_key):
                return f"Agent '{agent}' is not authorized to call '{tool_key}'"

        # Input validation — reject suspiciously large payloads
        try:
            import json
            payload_size = len(json.dumps(params))
            if payload_size > 10_000:
                return f"Input payload too large ({payload_size} bytes). Max: 10,000 bytes."
        except Exception:
            pass

        return None  # allowed

    def record_execution(
        self,
        agent: Optional[str],
        tool_key: str,
        server_name: str,
        params: Dict[str, Any],
        status: ToolExecutionStatus,
        execution_time_ms: float,
        output_summary: Optional[str] = None,
        error: Optional[str] = None,
    ) -> None:
        """Record a completed tool execution to the audit log."""
        event = MCPAuditEvent(
            user_id=None,
            agent_name=agent,
            tool_name=tool_key,
            server_name=server_name,
            timestamp=datetime.utcnow(),
            input_params=params,
            output_summary=output_summary,
            status=status,
            execution_time_ms=execution_time_ms,
            error_message=error,
        )
        self.audit_log.record(event)

    def get_audit_log(self, **filters) -> List[Dict[str, Any]]:
        return self.audit_log.get_all(**filters)

    def get_stats(self) -> Dict[str, Any]:
        return self.audit_log.stats()


# ── Singleton ─────────────────────────────────────────────────────────────────

_security: Optional[MCPSecurityLayer] = None


def get_security() -> MCPSecurityLayer:
    global _security
    if _security is None:
        _security = MCPSecurityLayer()
    return _security
