# ============================================================
# ExportEase AI — MCP Tool Registry
# ============================================================
"""
Central registry for all MCP tools. Servers self-register their tools
on startup. Supports dynamic discovery, category filtering, and
agent-permission-based access control.
"""
from __future__ import annotations

import logging
from collections import defaultdict
from typing import Any, Dict, List, Optional

from app.mcp.schemas import (
    MCPToolSchema,
    MCPServerSchema,
    MCPServerStatus,
    ToolCategory,
    AgentPermissionSchema,
)

logger = logging.getLogger(__name__)


class MCPRegistry:
    """
    Central MCP tool registry.
    - Servers register themselves with their tool manifests.
    - Clients query the registry for available tools.
    - Agent permission layer restricts which agents can call which tools.
    """

    def __init__(self):
        self._tools: Dict[str, MCPToolSchema]            = {}   # "server.tool_name" → schema
        self._servers: Dict[str, MCPServerSchema]        = {}   # server_id → schema
        self._permissions: Dict[str, AgentPermissionSchema] = {}  # agent → perms
        self._calls_by_tool: Dict[str, int]              = defaultdict(int)
        logger.info("[MCP Registry] Initialized — awaiting server registrations")

    # ── Server Registration ───────────────────────────────────────────────────

    def register_server(self, server: MCPServerSchema, tools: List[MCPToolSchema]) -> None:
        """Register a server and all its tools."""
        server.tools_count = len(tools)
        self._servers[server.id] = server
        for tool in tools:
            key = f"{server.id}.{tool.name}"
            self._tools[key] = tool
        logger.info(
            f"[MCP Registry] Registered server '{server.display_name}' "
            f"with {len(tools)} tool(s)"
        )

    def deregister_server(self, server_id: str) -> None:
        """Deregister a server and remove its tools."""
        if server_id in self._servers:
            del self._servers[server_id]
        # Remove associated tools
        keys_to_remove = [k for k in self._tools if k.startswith(f"{server_id}.")]
        for key in keys_to_remove:
            del self._tools[key]
        logger.info(f"[MCP Registry] Deregistered server '{server_id}'")

    # ── Permission Registration ───────────────────────────────────────────────

    def register_agent_permissions(self, perms: AgentPermissionSchema) -> None:
        """Set or update permissions for an agent."""
        self._permissions[perms.agent] = perms
        logger.debug(f"[MCP Registry] Permissions set for agent '{perms.agent}'")

    # ── Tool Discovery ────────────────────────────────────────────────────────

    def list_tools(
        self,
        category: Optional[ToolCategory] = None,
        server_id: Optional[str] = None,
        agent: Optional[str] = None,
    ) -> List[MCPToolSchema]:
        """Return all registered tools, optionally filtered."""
        tools = list(self._tools.values())

        if category:
            tools = [t for t in tools if t.category == category]
        if server_id:
            tools = [t for t in tools if t.server == server_id]
        if agent:
            perms = self._permissions.get(agent)
            if perms:
                if perms.allowed_tools:
                    tools = [
                        t for t in tools
                        if f"{t.server}.{t.name}" in perms.allowed_tools
                        or agent in t.agent_access
                        or not t.agent_access   # empty = accessible to all
                    ]
                denied = set(perms.denied_tools)
                tools = [t for t in tools if f"{t.server}.{t.name}" not in denied]

        return tools

    def get_tool(self, tool_key: str) -> Optional[MCPToolSchema]:
        """Get a tool by its full key (e.g. 'dgft.search_export_policy')."""
        return self._tools.get(tool_key)

    def list_servers(self) -> List[MCPServerSchema]:
        """Return all registered servers."""
        return list(self._servers.values())

    def get_server(self, server_id: str) -> Optional[MCPServerSchema]:
        return self._servers.get(server_id)

    # ── Agent Permissions ─────────────────────────────────────────────────────

    def check_permission(self, agent: str, tool_key: str) -> bool:
        """Return True if the agent is allowed to call the tool."""
        perms = self._permissions.get(agent)
        if not perms:
            return True   # no restrictions = open access (dev default)
        if tool_key in perms.denied_tools:
            return False
        if perms.allowed_tools and tool_key not in perms.allowed_tools:
            return False
        return True

    def list_permissions(self) -> List[AgentPermissionSchema]:
        return list(self._permissions.values())

    # ── Observability ─────────────────────────────────────────────────────────

    def record_call(self, tool_key: str) -> None:
        self._calls_by_tool[tool_key] += 1

    def get_call_counts(self) -> Dict[str, int]:
        return dict(self._calls_by_tool)

    def summary(self) -> Dict[str, Any]:
        return {
            "total_servers": len(self._servers),
            "total_tools":   len(self._tools),
            "total_agents":  len(self._permissions),
            "total_calls":   sum(self._calls_by_tool.values()),
            "servers": [
                {"id": s.id, "name": s.display_name, "status": s.status.value, "tools": s.tools_count}
                for s in self._servers.values()
            ],
        }


# ── Singleton ─────────────────────────────────────────────────────────────────

_registry: Optional[MCPRegistry] = None


def get_registry() -> MCPRegistry:
    """Return the global MCPRegistry singleton."""
    global _registry
    if _registry is None:
        _registry = MCPRegistry()
    return _registry


def reset_registry() -> None:
    """Reset registry (for testing)."""
    global _registry
    _registry = None
