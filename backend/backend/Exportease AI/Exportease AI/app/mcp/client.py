# ============================================================
# ExportEase AI — MCP Client (High-Level Interface)
# ============================================================
"""
High-level MCP client used by agents and services.
Wraps the registry, executor, and security layers into a
single clean interface for agent code.
"""
from __future__ import annotations

import logging
from typing import Any, Dict, List, Optional

from app.mcp.registry  import MCPRegistry
from app.mcp.executor  import MCPExecutor
from app.mcp.security  import MCPSecurityLayer
from app.mcp.schemas   import (
    ToolExecutionRequest,
    ToolExecutionStatus,
    ToolResult,
    MCPToolSchema,
    MCPServerSchema,
    AgentPermissionSchema,
    ToolCategory,
)

logger = logging.getLogger(__name__)


class MCPClient:
    """
    Primary MCP interface for agents and API endpoints.

    Usage:
        result = await mcp_client.call_tool(
            "dgft.search_export_policy",
            {"query": "mango export restrictions"},
            agent="compliance_agent",
        )
    """

    def __init__(
        self,
        registry:   MCPRegistry,
        executor:   MCPExecutor,
        security:   MCPSecurityLayer,
        servers:    Dict[str, Any],   # server_id → server instance
    ):
        self.registry  = registry
        self.executor  = executor
        self.security  = security
        self._servers  = servers   # server instances for actual method dispatch

    # ── Tool Execution ────────────────────────────────────────────────────────

    async def call_tool(
        self,
        tool_key: str,
        params:   Dict[str, Any] = None,
        agent:    Optional[str]  = None,
        user_id:  Optional[str]  = None,
        project_id: Optional[str] = None,
        timeout:  int = 30,
    ) -> ToolResult:
        """
        Execute a registered MCP tool by its full key (e.g. 'dgft.search_export_policy').
        Returns a structured ToolResult regardless of success or failure.
        """
        params = params or {}

        # Security validation
        error = self.security.validate_execution(agent, tool_key, params, self.registry)
        if error:
            result = ToolResult(
                tool=tool_key,
                server=tool_key.split(".")[0] if "." in tool_key else "unknown",
                status=ToolExecutionStatus.SKIPPED,
                error=error,
            )
            self.security.record_execution(
                agent, tool_key, result.server, params,
                ToolExecutionStatus.SKIPPED, 0, error=error,
            )
            return result

        # Resolve server instance
        server_id = tool_key.split(".")[0] if "." in tool_key else None
        server_instance = self._servers.get(server_id)

        # Build request
        request = ToolExecutionRequest(
            tool=tool_key,
            params=params,
            agent=agent,
            user_id=user_id,
            project_id=project_id,
            timeout=timeout,
        )

        # Execute
        result = await self.executor.execute(request, server_instance)

        # Audit record
        self.security.record_execution(
            agent=agent,
            tool_key=tool_key,
            server_name=result.server,
            params=params,
            status=result.status,
            execution_time_ms=result.execution_time_ms,
            output_summary=str(result.data)[:200] if result.data else None,
            error=result.error,
        )

        return result

    async def call_tools_parallel(
        self,
        calls: List[Dict[str, Any]],
        agent: Optional[str] = None,
    ) -> List[ToolResult]:
        """Execute multiple tools in parallel. Each call: {tool, params}."""
        import asyncio
        tasks = [
            self.call_tool(
                c["tool"], c.get("params", {}), agent=agent
            )
            for c in calls
        ]
        return await asyncio.gather(*tasks, return_exceptions=False)

    # ── Discovery ─────────────────────────────────────────────────────────────

    def list_tools(
        self,
        category: Optional[ToolCategory] = None,
        agent:    Optional[str]          = None,
    ) -> List[MCPToolSchema]:
        return self.registry.list_tools(category=category, agent=agent)

    def list_servers(self) -> List[MCPServerSchema]:
        return self.registry.list_servers()

    def get_tool_schema(self, tool_key: str) -> Optional[MCPToolSchema]:
        return self.registry.get_tool(tool_key)

    # ── Permissions ───────────────────────────────────────────────────────────

    def set_agent_permissions(self, perms: AgentPermissionSchema) -> None:
        self.registry.register_agent_permissions(perms)

    def list_permissions(self) -> List[AgentPermissionSchema]:
        return self.registry.list_permissions()

    # ── Observability ─────────────────────────────────────────────────────────

    def get_audit_log(self, agent: Optional[str] = None, limit: int = 100):
        return self.security.get_audit_log(agent=agent, limit=limit)

    def get_stats(self) -> Dict[str, Any]:
        return {
            "registry":  self.registry.summary(),
            "execution": self.security.get_stats(),
            "call_counts": self.registry.get_call_counts(),
        }

    async def health_check(self) -> Dict[str, Any]:
        """Check health of all registered servers."""
        from datetime import datetime
        results = []
        for server in self.registry.list_servers():
            instance = self._servers.get(server.id)
            health = {
                "server_id": server.id,
                "server_name": server.display_name,
                "status": server.status.value,
                "tools_count": server.tools_count,
                "is_mock": server.is_mock,
                "last_checked": datetime.utcnow().isoformat(),
            }
            if instance and hasattr(instance, "health_check"):
                try:
                    h = await instance.health_check()
                    health.update(h)
                except Exception as e:
                    health["error"] = str(e)
            results.append(health)
        return {"servers": results, "total": len(results)}
