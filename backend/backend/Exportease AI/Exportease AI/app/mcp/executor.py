# ============================================================
# ExportEase AI — MCP Tool Executor
# ============================================================
"""
Async tool executor with retry logic, timeout handling,
fallback to RAG, and structured result formatting.
"""
from __future__ import annotations

import asyncio
import logging
import time
from typing import Any, Dict, Optional

from app.mcp.schemas import (
    ToolExecutionRequest,
    ToolExecutionStatus,
    ToolResult,
)
from app.mcp.config import get_mcp_settings

logger = logging.getLogger(__name__)
settings = get_mcp_settings()


class MCPExecutor:
    """
    Executes MCP tool calls against registered servers.
    Handles:
    - Async execution with configurable timeouts
    - Retry with exponential backoff
    - Graceful fallback to RAG / stored knowledge
    - Structured ToolResult output
    """

    def __init__(self, registry, knowledge_client=None):
        self.registry = registry
        self.knowledge_client = knowledge_client  # fallback RAG client

    async def execute(
        self,
        request: ToolExecutionRequest,
        server_instance: Any = None,
    ) -> ToolResult:
        """
        Execute a tool call. server_instance is the actual server object
        that implements the tool method.
        """
        tool_key = request.tool
        start_time = time.monotonic()

        # Validate tool exists
        tool_schema = self.registry.get_tool(tool_key)
        if not tool_schema:
            return ToolResult(
                tool=tool_key,
                server=tool_key.split(".")[0] if "." in tool_key else "unknown",
                status=ToolExecutionStatus.FAILED,
                error=f"Tool '{tool_key}' not found in registry",
                execution_time_ms=0,
            )

        # Check agent permission
        if request.agent and not self.registry.check_permission(request.agent, tool_key):
            return ToolResult(
                tool=tool_key,
                server=tool_schema.server,
                status=ToolExecutionStatus.SKIPPED,
                error=f"Agent '{request.agent}' does not have permission to call '{tool_key}'",
                execution_time_ms=0,
            )

        if server_instance is None:
            return ToolResult(
                tool=tool_key,
                server=tool_schema.server,
                status=ToolExecutionStatus.FAILED,
                error="No server instance provided for execution",
                execution_time_ms=0,
            )

        # Execute with retry
        last_error: Optional[str] = None
        for attempt in range(settings.MCP_MAX_RETRIES + 1):
            try:
                result = await asyncio.wait_for(
                    self._call_server(server_instance, tool_schema.name, request.params),
                    timeout=request.timeout or settings.MCP_DEFAULT_TIMEOUT_SEC,
                )
                elapsed_ms = (time.monotonic() - start_time) * 1000
                self.registry.record_call(tool_key)

                return ToolResult(
                    tool=tool_key,
                    server=tool_schema.server,
                    status=ToolExecutionStatus.SUCCESS,
                    data=result.get("data"),
                    is_mock=result.get("is_mock", True),
                    citation=result.get("citation"),
                    confidence=result.get("confidence", 1.0),
                    execution_time_ms=elapsed_ms,
                )

            except asyncio.TimeoutError:
                last_error = f"Timeout after {request.timeout}s on attempt {attempt + 1}"
                logger.warning(f"[MCP Executor] {last_error} — tool: {tool_key}")
            except Exception as e:
                last_error = str(e)
                logger.warning(
                    f"[MCP Executor] Error on attempt {attempt + 1} for '{tool_key}': {e}"
                )

            if attempt < settings.MCP_MAX_RETRIES:
                await asyncio.sleep(settings.MCP_RETRY_BACKOFF_SEC * (attempt + 1))

        # All retries exhausted — attempt RAG fallback
        elapsed_ms = (time.monotonic() - start_time) * 1000
        fallback_result = await self._rag_fallback(request, tool_schema.name)
        if fallback_result:
            return ToolResult(
                tool=tool_key,
                server=tool_schema.server,
                status=ToolExecutionStatus.FALLBACK,
                data=fallback_result,
                is_fallback=True,
                fallback_source="RAG Knowledge Base",
                error=last_error,
                execution_time_ms=elapsed_ms,
            )

        return ToolResult(
            tool=tool_key,
            server=tool_schema.server,
            status=ToolExecutionStatus.FAILED,
            error=last_error or "Unknown error",
            execution_time_ms=elapsed_ms,
        )

    async def _call_server(
        self, server_instance: Any, tool_name: str, params: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Dynamically call the method on the server object."""
        method = getattr(server_instance, tool_name, None)
        if method is None:
            raise AttributeError(
                f"Server '{type(server_instance).__name__}' has no method '{tool_name}'"
            )
        if asyncio.iscoroutinefunction(method):
            return await method(**params)
        return method(**params)

    async def _rag_fallback(
        self, request: ToolExecutionRequest, tool_name: str
    ) -> Optional[Dict[str, Any]]:
        """
        Attempt to answer the tool request using the RAG knowledge base.
        Returns structured fallback data or None if not available.
        """
        if not self.knowledge_client:
            return None
        try:
            query = request.params.get("query", tool_name.replace("_", " "))
            response = await self.knowledge_client.search({"query": query, "top_k": 3})
            if response and response.get("results"):
                return {
                    "fallback": True,
                    "source": "RAG Knowledge Base",
                    "note": "Information retrieved from stored official documents "
                            "because the live API was unavailable.",
                    "results": response["results"],
                }
        except Exception as e:
            logger.warning(f"[MCP Executor] RAG fallback also failed: {e}")
        return None
