# ============================================================
# ExportEase AI — MCP Layer
# ============================================================
"""
Model Context Protocol (MCP) integration layer for ExportEase AI.
Provides tool discovery, execution, security, and audit capabilities
that extend the existing AI + RAG architecture.
"""
from app.mcp.registry import MCPRegistry
from app.mcp.client import MCPClient
from app.mcp.schemas import MCPToolSchema, MCPServerSchema, ToolResult

__all__ = ["MCPRegistry", "MCPClient", "MCPToolSchema", "MCPServerSchema", "ToolResult"]
