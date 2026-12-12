# ============================================================
# ExportEase AI — CRM MCP Server Connector
# ============================================================
"""
Customer Relationship Management (CRM) connector.
Simulates connection to Salesforce/HubSpot for buyer details and past interactions.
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

class CRMServer(BaseMCPServer):
    IS_MOCK = True
    SERVER_ID = "crm_system"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="crm_system",
            display_name="Enterprise CRM Connector",
            provider="Internal / Salesforce / HubSpot",
            description="Access buyer profiles, past interactions, and sales pipelines.",
            url="internal://crm-api",
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.BEARER_TOKEN,
            category=ToolCategory.BUSINESS_SYSTEM, is_mock=True,
            tags=["crm", "buyers", "sales"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="get_buyer_profile",
                description="Retrieve details about a registered buyer or lead.",
                server=self.SERVER_ID, category=ToolCategory.BUSINESS_SYSTEM,
                parameters=[
                    ToolParameter(name="buyer_name", type="string", description="Name of the buyer or company"),
                ],
                agent_access=["supervisor_agent", "buyer_intelligence_agent"],
            ),
        ]

    async def get_buyer_profile(self, buyer_name: str) -> Dict[str, Any]:
        return self._mock_result(
            data={"buyer_name": buyer_name, "status": "ACTIVE_LEAD", "country": "UAE", "industry": "Retail", "past_orders": 3, "total_value": "$125,000"},
            citation="Internal CRM System",
        )
