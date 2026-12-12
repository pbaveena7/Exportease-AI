# ============================================================
# ExportEase AI — ICEGATE MCP Server Connector
# ============================================================
"""
ICEGATE (Indian Customs Electronic Data Interchange Gateway) connector.
Provides shipping bill information, customs workflow lookup, and filing guidance.
Mock-first with real API key hook-in.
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


class ICEGATEServer(BaseMCPServer):
    """ICEGATE customs and shipping intelligence connector."""
    IS_MOCK = True
    SERVER_ID = "icegate"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="icegate",
            display_name="ICEGATE — Indian Customs EDI Gateway",
            provider="CBIC / Government of India",
            description="Shipping bill filing, customs workflow lookup, document requirements, and port clearance status.",
            url=settings.ICEGATE_API_URL,
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.API_KEY if settings.ICEGATE_API_KEY else MCPAuthType.NONE,
            category=ToolCategory.GOVERNMENT, is_mock=True,
            tags=["customs", "shipping-bill", "icegate", "port"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="get_shipping_bill_status",
                description="Retrieve shipping bill filing status and customs processing information.",
                server=self.SERVER_ID, category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="shipping_bill_no", type="string", description="Shipping bill number"),
                    ToolParameter(name="port_code", type="string", description="Port code (e.g. INNSA6 for JNPT)", required=False),
                ],
                agent_access=["compliance_agent", "logistics_agent", "supervisor_agent"],
                tags=["shipping-bill", "status"],
            ),
            MCPToolSchema(
                name="get_customs_workflow",
                description="Get step-by-step customs clearance workflow for a product/HS code.",
                server=self.SERVER_ID, category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="hs_code", type="string", description="HS/ITC-HS code"),
                    ToolParameter(name="export_type", type="string", description="Export type", required=False,
                                  enum_values=["SEA", "AIR", "LAND", "COURIER"]),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["workflow", "clearance"],
            ),
            MCPToolSchema(
                name="get_document_requirements",
                description="Get mandatory document checklist for customs filing at a specific port.",
                server=self.SERVER_ID, category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="product_category", type="string", description="Product category or HS chapter"),
                    ToolParameter(name="destination_country", type="string", description="Destination country"),
                    ToolParameter(name="port_code", type="string", description="Indian export port code", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["documents", "checklist"],
            ),
        ]

    async def get_shipping_bill_status(self, shipping_bill_no: str, port_code: str = "INNSA6") -> Dict[str, Any]:
        return self._mock_result(
            data={
                "shipping_bill_no": shipping_bill_no,
                "port_code": port_code,
                "status": "LET EXPORT ORDER GRANTED",
                "filing_date": "2024-01-15",
                "examination_status": "EXAMINATION DONE",
                "out_of_charge": "YES",
                "drawback_status": "SANCTIONED",
                "rodtep_status": "CREDIT LEDGER UPDATED",
                "vessel_details": {"carrier": "Major Shipping Line", "voyage": "Sample Voyage"},
            },
            citation="ICEGATE EDI — Shipping Bill Processing System",
        )

    async def get_customs_workflow(self, hs_code: str, export_type: str = "SEA") -> Dict[str, Any]:
        return self._mock_result(
            data={
                "hs_code": hs_code, "export_type": export_type,
                "workflow_steps": [
                    {"step": 1, "name": "IEC Verification", "authority": "DGFT", "time": "Instant"},
                    {"step": 2, "name": "Shipping Bill Filing", "authority": "ICEGATE", "time": "1-2 hours"},
                    {"step": 3, "name": "Risk Assessment", "authority": "Customs", "time": "Automated"},
                    {"step": 4, "name": "Physical Examination (if selected)", "authority": "Customs Officers", "time": "1-3 hours"},
                    {"step": 5, "name": "Let Export Order", "authority": "Customs", "time": "Same day"},
                    {"step": 6, "name": "Duty Drawback / RoDTEP Credit", "authority": "Customs", "time": "7-14 days"},
                ],
                "estimated_total_time": "Same day to 2 business days",
            },
            citation="ICEGATE Customs Clearance Procedure Guidelines",
        )

    async def get_document_requirements(
        self, product_category: str, destination_country: str, port_code: str = None
    ) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "product_category": product_category, "destination": destination_country,
                "mandatory_documents": [
                    {"name": "Shipping Bill", "form": "SB-3/SB-4", "filed_at": "ICEGATE"},
                    {"name": "Commercial Invoice", "format": "As per Trade terms"},
                    {"name": "Packing List", "format": "Itemized"},
                    {"name": "Bill of Lading / Airway Bill", "issued_by": "Carrier"},
                    {"name": "Certificate of Origin", "issued_by": "Chamber of Commerce / DGFT"},
                    {"name": "AD Code Registration Letter", "issued_by": "Authorized Dealer Bank"},
                ],
                "conditional_documents": [
                    {"name": "Phytosanitary Certificate", "condition": "For agricultural/food products"},
                    {"name": "Export License", "condition": "For restricted goods"},
                    {"name": "Quality Certificate", "condition": "For food/pharma exports"},
                ],
            },
            citation="ICEGATE Document Requirements — Export Procedures Manual",
        )


# ============================================================
# CBIC MCP Server
# ============================================================
class CBICServer(BaseMCPServer):
    """CBIC GST export rules, customs notifications, and duty information connector."""
    IS_MOCK = True
    SERVER_ID = "cbic"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="cbic",
            display_name="CBIC — Central Board of Indirect Taxes & Customs",
            provider="Government of India",
            description="GST export rules, customs notifications, duty structures, and export compliance verification.",
            url=settings.CBIC_API_URL,
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.API_KEY if settings.CBIC_API_KEY else MCPAuthType.NONE,
            category=ToolCategory.GOVERNMENT, is_mock=True,
            tags=["gst", "customs-duty", "cbic", "compliance"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="get_gst_export_rules",
                description="Retrieve GST rules applicable to exports including zero-rating, LUT, and refund procedures.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="product_type", type="string", description="Type of product being exported"),
                    ToolParameter(name="export_type", type="string", description="Export type", required=False,
                                  enum_values=["DIRECT", "MERCHANT", "DEEMED"]),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["gst", "zero-rating", "lut"],
            ),
            MCPToolSchema(
                name="get_customs_duty",
                description="Retrieve basic customs duty, IGST, and cess rates for a given HS code.",
                server=self.SERVER_ID, category=ToolCategory.GOVERNMENT,
                parameters=[
                    ToolParameter(name="hs_code", type="string", description="HS code (6 or 8 digit)"),
                    ToolParameter(name="country", type="string", description="Import country for MFN vs preferential rates", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["duty", "tariff", "hs-code"],
            ),
            MCPToolSchema(
                name="verify_export_compliance",
                description="Verify complete export compliance status including GST, customs, and DGFT requirements.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="gstin", type="string", description="GSTIN of the exporter"),
                    ToolParameter(name="product_hs_code", type="string", description="Product HS code"),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["compliance", "gstin", "verification"],
            ),
        ]

    async def get_gst_export_rules(self, product_type: str, export_type: str = "DIRECT") -> Dict[str, Any]:
        return self._mock_result(
            data={
                "product_type": product_type, "export_type": export_type,
                "gst_rate_on_export": "0% (Zero-rated supply under GST)",
                "options": [
                    {"name": "Export under LUT/Bond", "description": "Export without payment of IGST — most common", "recommended": True},
                    {"name": "Export with payment of IGST", "description": "Pay IGST and claim refund later"},
                ],
                "refund_mechanism": "File GSTR-1, refund processed by GST department",
                "lut_validity": "Financial year (April to March)",
                "lut_filing": "FORM GST RFD-11 on GST portal",
                "timeline": "LUT filing: online, immediate. Refund: 60 days",
            },
            citation="CBIC Circular No. 4/4/2017-GST; GST Act Section 16(3)",
        )

    async def get_customs_duty(self, hs_code: str, country: str = None) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "hs_code": hs_code,
                "basic_customs_duty": "0% (export — no export duty for most products)",
                "note": "Export duty applies only to specific restricted items (e.g., iron ore, rice husk)",
                "import_duty_at_destination": {
                    "country": country or "Various",
                    "note": "Check destination country customs authority for import duty rates",
                },
                "rodtep_benefit": "Available for most manufactured goods — check CBIC notification",
            },
            citation="CBIC Customs Tariff Act 1975; CBIC Notification 19/2015-Customs",
        )

    async def verify_export_compliance(self, gstin: str, product_hs_code: str) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "gstin": gstin, "product_hs_code": product_hs_code,
                "gst_status": "ACTIVE",
                "lut_filed": True,
                "e_way_bill_required": False,
                "compliance_score": 95,
                "issues": [],
                "recommendations": ["Ensure AD Code is registered at the exporting port bank"],
            },
            citation="CBIC GST Compliance Portal",
        )


# ============================================================
# RBI MCP Server
# ============================================================
class RBIServer(BaseMCPServer):
    """RBI forex regulations, export payment rules, and FEMA guidance connector."""
    IS_MOCK = True
    SERVER_ID = "rbi"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="rbi",
            display_name="RBI — Reserve Bank of India",
            provider="Reserve Bank of India",
            description="Forex regulations, export payment rules, FEMA compliance, and currency exchange information.",
            url=settings.RBI_API_URL,
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.API_KEY if settings.RBI_API_KEY else MCPAuthType.NONE,
            category=ToolCategory.FINANCE, is_mock=True,
            tags=["forex", "fema", "rbi", "payment"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="get_forex_regulations",
                description="Retrieve RBI forex regulations applicable to export transactions.",
                server=self.SERVER_ID, category=ToolCategory.FINANCE,
                parameters=[
                    ToolParameter(name="transaction_type", type="string", description="Export payment transaction type",
                                  enum_values=["advance_payment", "lc", "open_account", "consignment"]),
                    ToolParameter(name="currency", type="string", description="Transaction currency (e.g. USD, EUR)", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["forex", "payment", "regulation"],
            ),
            MCPToolSchema(
                name="get_fema_guidelines",
                description="Get FEMA (Foreign Exchange Management Act) guidelines for exporters.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="query", type="string", description="FEMA query (e.g. 'export realization period')"),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["fema", "compliance"],
            ),
            MCPToolSchema(
                name="get_live_fx_rates",
                description="Get current RBI reference rates for major export currencies.",
                server=self.SERVER_ID, category=ToolCategory.FINANCE,
                parameters=[
                    ToolParameter(name="currencies", type="string", description="Comma-separated currency codes (e.g. 'USD,EUR,GBP')", required=False),
                ],
                agent_access=["compliance_agent", "supervisor_agent", "logistics_agent"],
                tags=["fx-rates", "currency"],
            ),
        ]

    async def get_forex_regulations(self, transaction_type: str, currency: str = "USD") -> Dict[str, Any]:
        realization_periods = {
            "advance_payment": "Realization before shipment — no period limit",
            "lc": "Realization within 9 months of shipment date",
            "open_account": "Realization within 9 months of shipment date",
            "consignment": "Must be realized within 9 months",
        }
        return self._mock_result(
            data={
                "transaction_type": transaction_type, "currency": currency,
                "realization_period": realization_periods.get(transaction_type, "9 months from shipment"),
                "ad_bank_requirement": "Mandatory AD Category I bank for all export transactions",
                "reporting": "GR/SDF form mandatory for all export transactions above USD 25,000",
                "write_off_limit": "Up to 10% of export value can be written off after 3 years",
                "rbi_approval_required": transaction_type in ["consignment"],
            },
            citation="RBI Master Direction on Export of Goods & Services (FED Master Dir. 16/2015-16)",
        )

    async def get_fema_guidelines(self, query: str) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "query": query,
                "key_provisions": [
                    "Export proceeds must be realized within 9 months from date of shipment",
                    "All export transactions above USD 25,000 require GR/SDF filing",
                    "AD bank must be informed of all export receipts",
                    "Advance payment received must be utilized within 12 months",
                ],
                "penalties": "Non-realization within prescribed period attracts penalty under FEMA",
                "extensions": "Extensions available from RBI for genuine cases",
            },
            citation="FEMA 1999, RBI Circular A.P. (DIR Series) 2015-16",
        )

    async def get_live_fx_rates(self, currencies: str = "USD,EUR,GBP,AED") -> Dict[str, Any]:
        rates = {
            "USD": {"buy": 83.50, "sell": 83.75, "rbi_ref": 83.62},
            "EUR": {"buy": 91.20, "sell": 91.55, "rbi_ref": 91.38},
            "GBP": {"buy": 106.30, "sell": 106.70, "rbi_ref": 106.50},
            "AED": {"buy": 22.74, "sell": 22.82, "rbi_ref": 22.78},
            "JPY": {"buy": 0.557, "sell": 0.561, "rbi_ref": 0.559},
            "SGD": {"buy": 62.10, "sell": 62.40, "rbi_ref": 62.25},
        }
        requested = [c.strip().upper() for c in currencies.split(",")]
        filtered = {c: rates[c] for c in requested if c in rates}
        return self._mock_result(
            data={"rates": filtered, "base": "INR", "source": "RBI Reference Rates"},
            citation="RBI Reference Rate — indicative rates",
            confidence=0.92,
        )


# ============================================================
# APEDA MCP Server
# ============================================================
class APEDAServer(BaseMCPServer):
    """APEDA/FSSAI agricultural export compliance and food certification connector."""
    IS_MOCK = True
    SERVER_ID = "apeda"

    def get_server_schema(self) -> MCPServerSchema:
        return MCPServerSchema(
            id=self.SERVER_ID, name="apeda",
            display_name="APEDA / FSSAI — Agricultural Export & Food Safety",
            provider="Government of India",
            description="Agricultural export compliance, food safety certification, APEDA registration, and export requirements.",
            url=settings.APEDA_API_URL,
            status=MCPServerStatus.MOCK,
            authentication=MCPAuthType.API_KEY if settings.APEDA_API_KEY else MCPAuthType.NONE,
            category=ToolCategory.COMPLIANCE, is_mock=True,
            tags=["apeda", "fssai", "food-safety", "agriculture"],
        )

    def get_tools(self) -> List[MCPToolSchema]:
        return [
            MCPToolSchema(
                name="check_apeda_registration",
                description="Check if a product/exporter requires APEDA registration.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="product_category", type="string", description="Product category (e.g. 'fruits', 'cereals', 'processed food')"),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["apeda", "registration"],
            ),
            MCPToolSchema(
                name="get_food_export_requirements",
                description="Get food safety and export requirements for a specific food product and destination.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="product_name", type="string", description="Food product name"),
                    ToolParameter(name="destination_country", type="string", description="Destination country"),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["food-safety", "fssai", "export-requirements"],
            ),
            MCPToolSchema(
                name="get_phytosanitary_requirements",
                description="Get phytosanitary certificate requirements for plant-based exports.",
                server=self.SERVER_ID, category=ToolCategory.COMPLIANCE,
                parameters=[
                    ToolParameter(name="commodity", type="string", description="Plant commodity name"),
                    ToolParameter(name="destination", type="string", description="Destination country code"),
                ],
                agent_access=["compliance_agent", "supervisor_agent"],
                tags=["phytosanitary", "plant-quarantine"],
            ),
        ]

    async def check_apeda_registration(self, product_category: str) -> Dict[str, Any]:
        apeda_products = ["fruits", "vegetables", "cereals", "processed food", "meat", "poultry", "dairy", "floriculture"]
        requires = any(p in product_category.lower() for p in apeda_products)
        return self._mock_result(
            data={
                "product_category": product_category,
                "apeda_registration_required": requires,
                "registration_type": "RCMC (Registration-cum-Membership Certificate)" if requires else "Not required",
                "issuing_authority": "APEDA — Agricultural and Processed Food Products Export Development Authority",
                "validity": "5 years",
                "application_url": "https://apeda.gov.in",
                "fee": "INR 10,000 + GST",
            },
            citation="APEDA Act 1985 — Registration Requirements",
        )

    async def get_food_export_requirements(self, product_name: str, destination_country: str) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "product": product_name, "destination": destination_country,
                "fssai_requirements": [
                    "FSSAI License (Central) mandatory for export",
                    "Product must comply with destination country food safety standards",
                    "Maximum Residue Limits (MRL) for pesticides must be verified",
                ],
                "labeling_requirements": f"Labels must comply with {destination_country} food labeling regulations",
                "certification_required": ["FSSAI Certificate", "Phytosanitary Certificate (if plant-based)"],
                "testing_labs": "NABL-accredited testing laboratory required",
                "shelf_life": "Minimum 75% remaining shelf life at time of export",
            },
            citation="FSSAI Export Guidelines; APEDA Export Manual",
        )

    async def get_phytosanitary_requirements(self, commodity: str, destination: str) -> Dict[str, Any]:
        return self._mock_result(
            data={
                "commodity": commodity, "destination": destination,
                "phytosanitary_certificate_required": True,
                "issuing_authority": "Plant Quarantine Authority (NPPO India)",
                "inspection_authority": "Directorate of Plant Protection, Quarantine & Storage",
                "treatment_required": "Heat treatment / Cold treatment may be required for specific pests",
                "import_permit_required": f"Check {destination} national plant protection organization",
                "protocol": f"Bilateral phytosanitary protocol India-{destination} (if applicable)",
                "application": "Apply at nearest Plant Quarantine Station",
            },
            citation="NPPO India — Phytosanitary Requirements; IPPC Standards",
        )
