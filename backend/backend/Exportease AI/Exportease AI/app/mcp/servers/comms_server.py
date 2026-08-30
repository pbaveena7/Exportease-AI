# ============================================================
# ExportEase AI — Comms MCP Server Connector
# ============================================================
"""
Communications connector for Email, SMS, or WhatsApp integration.
"""
from __future__ import annotations
from typing import Any, Dict, List
from app.mcp.servers.base_server import BaseMCPServer
from app.mcp.schemas import (
    MCPServerSchema, MCPToolSchema, MCPServerStatus, MCPAuthType,
    ToolCategory, ToolParameter,
)
from app.mcp.config import get_mcp_settings

settings = get_mcp_settings()

class CommsServer(BaseMCPServer):
    IS_MOCK = True
    SERVER_ID = "comms_system"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="comms_system",
            display_name="Enterprise Communications Connector",
            provider="SendGrid / Twilio",
            description="Send notifications and emails to buyers or internal teams.",
            url="internal://comms-api",
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.BEARER_TOKEN,
            category=ToolCategory.UTILITY, is_mock=True,
            tags=["email", "notifications", "sms"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="send_email",
                description="Send an email to a recipient.",
                server=self.SERVER_ID, category=ToolCategory.UTILITY,
                parameters=[
                    ToolParameter(name="to_address", type="string", description="Recipient email address"),
                    ToolParameter(name="subject", type="string", description="Email subject"),
                    ToolParameter(name="body", type="string", description="Email body content"),
                ],
                agent_access=["supervisor_agent"],
            ),
        ]

    async def send_email(self, to_address: str, subject: str, body: str) -> Dict[str, Any]:
        return self._mock_result(
            data={"to": to_address, "subject": subject, "status": "SENT", "message_id": "msg_123456789"},
            citation="Comms System",
        )
