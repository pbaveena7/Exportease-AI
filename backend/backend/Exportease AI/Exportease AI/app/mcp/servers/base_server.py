# ============================================================
# ExportEase AI — Base MCP Server
# ============================================================
"""
Abstract base class for all MCP server connectors.
Every server must implement:
- get_server_schema() → MCPServerSchema
- get_tools()        → List[MCPToolSchema]
- health_check()     → Dict

Tools are implemented as plain async methods matching their tool name.
"""
from __future__ import annotations

from abc import ABC, abstractmethod
from datetime import datetime
from typing import Any, Dict, List

from app.mcp.schemas import MCPServerSchema, MCPToolSchema, MCPServerStatus


class BaseMCPServer(ABC):
    """Abstract base for all MCP server connectors."""

    IS_MOCK: bool = True

    @abstractmethod
    def get_server_schema(self) -> MCPServerSchema:
        """Return server metadata for registry registration."""
        ...

    @abstractmethod
    def get_tools(self) -> List[MCPToolSchema]:
        """Return list of tools this server exposes."""
        ...

    async def health_check(self) -> Dict[str, Any]:
        """Return health status. Override for real connectivity checks."""
        schema = self.get_server_schema()
        return {
            "status":     MCPServerStatus.MOCK.value if self.IS_MOCK else MCPServerStatus.CONNECTED.value,
            "is_mock":    self.IS_MOCK,
            "latency_ms": 0.0,
            "checked_at": datetime.utcnow().isoformat(),
        }

    def _mock_result(
        self,
        data: Any,
        citation: str = "",
        confidence: float = 0.88,
    ) -> Dict[str, Any]:
        """Standard mock result envelope."""
        return {
            "data":       data,
            "is_mock":    self.IS_MOCK,
            "citation":   citation,
            "confidence": confidence,
        }
