# ============================================================
# ExportEase AI — DGFT MCP Server Connector
# ============================================================
"""
Directorate General of Foreign Trade (DGFT) MCP connector.
Mock-first: returns realistic data structured from official DGFT sources.
Real API key can be plugged in via DGFT_API_KEY env var.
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


class DGFTServer(BaseMCPServer):
    """DGFT export policy and ITC-HS code intelligence connector."""

    IS_MOCK = True  # Will be False when DGFT_API_KEY is set

    SERVER_ID = "dgft"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID,
            name="dgft",
            display_name="DGFT — Directorate General of Foreign Trade",
            provider="Government of India",
            description="Export policies, ITC-HS codes, restrictions, EXIM notifications, and export permissions.",
            url=settings.DGFT_API_URL,
            status=MCPServerStatus.MOCK if self.IS_MOCK else MCPServerStatus.CONNECTED,
            authentication=MCPAuthType.API_KEY if settings.DGFT_API_KEY else MCPAuthType.NONE,
            category=ToolCategory.GOVERNMENT,
            is_mock=self.IS_MOCK,
            tags=["government", "export-policy", "itc-hs", "india"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="search_export_policy",
                description="Search DGFT export policies, notifications, and circulars.",
                server=self.SERVER_ID,
                category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="query", type="string", description="Policy search query (e.g. 'mango export restrictions 2024')"),
                    ToolParameter(name="year", type="integer", description="Filter by year", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["policy", "regulation", "dgft"],
            ),
            MCPToolSchema(
                name="get_itc_hs_info",
                description="Retrieve ITC-HS (Indian Trade Classification) code details, export licensing, and duty drawback info.",
                server=self.SERVER_ID,
                category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="hs_code", type="string", description="ITC-HS code (e.g. '09103000' for turmeric)"),
                ],
                agent_access=["compliance_agent", "supervisor_agent", "hs_agent"],
                tags=["itc-hs", "classification", "duty-drawback"],
            ),
            MCPToolSchema(
                name="check_export_restrictions",
                description="Check if a product has export restrictions, licensing requirements, or is prohibited.",
                server=self.SERVER_ID,
                category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="product_name", type="string", description="Product name"),
                    ToolParameter(name="hs_code",      type="string", description="HS/ITC-HS code", required=False),
                    ToolParameter(name="destination",  type="string", description="Destination country", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["restrictions", "prohibition", "licensing"],
            ),
            MCPToolSchema(
                name="get_export_incentives",
                description="Retrieve DGFT export incentive schemes: MEIS, RoDTEP, Advance Authorization, EPCG.",
                server=self.SERVER_ID,
                category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="product_category", type="string", description="Product category or HS chapter"),
                    ToolParameter(name="scheme", type="string", description="Incentive scheme name", required=False,
                                  enum_values=["MEIS", "RoDTEP", "Advance Authorization", "EPCG", "all"]),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["incentives", "rodtep", "meis", "epcg"],
            ),
            MCPToolSchema(
                name="validate_export_permission",
                description="Validate if an exporter has all required permissions for a specific export.",
                server=self.SERVER_ID,
                category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="product_hs_code", type="string", description="Product HS code"),
                    ToolParameter(name="destination_country", type="string", description="Destination country ISO code"),
                    ToolParameter(name="quantity_mt", type="string", description="Quantity in metric tons", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["permission", "validation", "export-control"],
            ),
        ]

    # ── Tool Implementations ───────────────────────────────────────────────

    async def search_export_policy(self, query: str, year: int = None) -> Dict[str, Any]:
        """Search DGFT export policies."""
        q = query.lower()
        results = [
            {
                "notification_no": "2/2015-20",
                "title": "Export Policy on Agricultural Products",
                "type": "Notification",
                "date": "2024-04-01",
                "summary": "Free export of most agricultural products except onion, wheat under quota system.",
                "url": "https://dgft.gov.in/CP/",
                "policy_status": "Active",
            },
            {
                "notification_no": "General Notes",
                "title": "ITC(HS) Schedule 2 — Export Policy",
                "type": "Schedule",
                "date": "2024-01-15",
                "summary": "Consolidated export policy for all commodities under ITC(HS) classification.",
                "url": "https://dgft.gov.in/CP/",
                "policy_status": "Active",
            },
        ]
        if "mango" in q or "fruit" in q:
            results.insert(0, {
                "notification_no": "Not. 23/2023",
                "title": "Export of Mangoes — Phytosanitary Requirements",
                "type": "Advisory",
                "date": "2023-03-15",
                "summary": "Mangoes require phytosanitary certificate from NPPO India. "
                           "Vapor heat treatment mandatory for Japan/Korea exports.",
                "url": "https://dgft.gov.in",
                "policy_status": "Active",
            })
        return self._mock_result(
            data={"query": query, "results": results, "total": len(results)},
            citation="DGFT Foreign Trade Policy 2023-28, Schedule 2",
        )

    async def get_itc_hs_info(self, hs_code: str) -> Dict[str, Any]:
        """Get ITC-HS code details."""
        return self._mock_result(
            data={
                "hs_code": hs_code,
                "description": f"Product classified under ITC-HS {hs_code}",
                "export_policy": "Free",
                "import_policy": "Free",
                "duty_drawback_rate": "2.5%",
                "rodtep_rate": "1.8%",
                "licensing_required": False,
                "conditions": ["Standard phytosanitary requirements apply for agricultural items"],
                "chapter": hs_code[:2],
                "related_notifications": ["FTP 2023-28 Schedule 2"],
            },
            citation=f"ITC(HS) Classification 2022 — HS {hs_code}",
        )

    async def check_export_restrictions(
        self, product_name: str, hs_code: str = None, destination: str = None
    ) -> Dict[str, Any]:
        """Check export restrictions for a product."""
        restricted_products = {"onion", "wheat", "rice", "sugar"}
        is_restricted = any(r in product_name.lower() for r in restricted_products)
        return self._mock_result(
            data={
                "product": product_name,
                "hs_code": hs_code,
                "destination": destination,
                "status": "RESTRICTED" if is_restricted else "FREE",
                "restrictions": [
                    {
                        "type": "Quantity Restriction",
                        "description": "Subject to MEQ (Minimum Export Price) conditions",
                        "authority": "DGFT",
                    }
                ] if is_restricted else [],
                "licensing_required": is_restricted,
                "caveats": [
                    "Verify current policy at dgft.gov.in before shipment",
                    "Restrictions may change; check latest notifications",
                ],
            },
            citation="DGFT Foreign Trade Policy 2023-28",
        )

    async def get_export_incentives(
        self, product_category: str, scheme: str = "all"
    ) -> Dict[str, Any]:
        """Get DGFT export incentive schemes."""
        return self._mock_result(
            data={
                "product_category": product_category,
                "schemes": [
                    {
                        "name": "RoDTEP",
                        "description": "Remission of Duties and Taxes on Exported Products",
                        "rate": "1.5% - 4.3% of FOB value",
                        "applicability": "Most manufactured goods",
                        "status": "Active",
                    },
                    {
                        "name": "EPCG",
                        "description": "Export Promotion Capital Goods — duty-free import of capital goods",
                        "rate": "0% customs duty on capital goods",
                        "export_obligation": "6x duty saved in 6 years",
                        "status": "Active",
                    },
                    {
                        "name": "Advance Authorization",
                        "description": "Duty-free import of raw materials for export production",
                        "rate": "Duty-free inputs",
                        "status": "Active",
                    },
                ],
                "recommendation": f"For {product_category}, RoDTEP and Advance Authorization are most applicable.",
            },
            citation="DGFT Foreign Trade Policy 2023-28, Chapter 4 (Duty Exemption/Remission Schemes)",
        )

    async def validate_export_permission(
        self, product_hs_code: str, destination_country: str, quantity_mt: str = None
    ) -> Dict[str, Any]:
        """Validate export permission for a product-destination combination."""
        return self._mock_result(
            data={
                "product_hs_code": product_hs_code,
                "destination": destination_country,
                "quantity_mt": quantity_mt,
                "permission_status": "PERMITTED",
                "conditions": [
                    "Standard export documentation required",
                    "Phytosanitary certificate required for agricultural products",
                    "AD Code registration at port of export required",
                ],
                "required_documents": [
                    "IEC (Import Export Code)",
                    "Shipping Bill",
                    "Commercial Invoice",
                    "Packing List",
                    "Certificate of Origin",
                ],
                "estimated_processing_time": "1-3 business days",
                "validity": "Permission valid per shipment",
            },
            citation="DGFT FTP 2023-28 — Export Permission Framework",
        )
