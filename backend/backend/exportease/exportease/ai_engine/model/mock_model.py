"""
ai_engine/model/mock_model.py

MockLLM — deterministic template-based LLM for development without GPU.
Returns structured JSON that passes agent schema validation.
Used when CPU_ONLY_MODE=true.

NEVER use in production. Production uses the real Qwen2.5-1.5B-Instruct model.
"""

from __future__ import annotations

import json
import logging
from typing import Any, Dict, Optional

logger = logging.getLogger(__name__)


class MockLLM:
    """
    Deterministic mock LLM for development.
    Returns pre-defined structured responses matching agent output schemas.
    Enables full 8-agent pipeline testing without a GPU.
    """

    def __init__(self):
        logger.warning(
            "MockLLM active — CPU_ONLY_MODE=true. "
            "Real model (Qwen2.5-1.5B-Instruct) will NOT be used."
        )
        self._call_count = 0

    @property
    def model_name(self) -> str:
        return "mock-llm-dev"

    def generate(
        self,
        prompt: str,
        max_new_tokens: int = 512,
        temperature: float = 0.1,
        **kwargs,
    ) -> str:
        """
        Generate a mock text response.
        Detects the agent context from the prompt and returns appropriate mock output.
        """
        self._call_count += 1
        prompt_lower = prompt.lower()

        if "task: product identification agent" in prompt_lower:
            return self._product_response()
        elif "task: hs code classification agent" in prompt_lower:
            return self._hs_response()
        elif "task: compliance agent" in prompt_lower:
            return self._compliance_response()
        elif "task: document agent" in prompt_lower:
            return self._document_response()
        elif "task: certification agent" in prompt_lower:
            return self._certification_response()
        elif "task: market intelligence agent" in prompt_lower:
            return self._market_response()
        elif "task: risk assessment agent" in prompt_lower:
            return self._risk_response()
        elif "task: export planner agent" in prompt_lower:
            return self._planner_response()
        else:
            return json.dumps({"response": "Mock LLM response", "confidence": 0.75})

    def generate_structured(
        self,
        prompt: str,
        output_schema: Optional[Dict] = None,
        max_new_tokens: int = 512,
        temperature: float = 0.1,
    ) -> Dict[str, Any]:
        """Generate a mock structured (dict) response."""
        text = self.generate(prompt, max_new_tokens, temperature)
        try:
            return json.loads(text)
        except json.JSONDecodeError:
            return {"response": text, "confidence": 0.75}

    # -----------------------------------------------------------------------
    # Mock responses per agent
    # -----------------------------------------------------------------------

    def _product_response(self) -> str:
        return json.dumps({
            "product_name": "Turmeric Powder",
            "product_description": (
                "Ground dried rhizome of Curcuma longa. "
                "Golden yellow spice used in food, cosmetics, and medicine."
            ),
            "product_category": "Spices and Herbs",
            "export_form": "powder",
            "origin_state": "Andhra Pradesh / Telangana / Tamil Nadu",
            "hsn_hint": "0910.30",
            "confidence": 0.95,
            "sources": ["chunk-turmeric-hs-001", "chunk-dgft-export-003"],
            "warnings": [],
        })

    def _hs_response(self) -> str:
        return json.dumps({
            "hs_code": "0910.30",
            "hs_description": "Turmeric (Curcuma), ground",
            "chapter": "09",
            "heading": "0910",
            "subheading": "0910.30",
            "confidence": 0.97,
            "sources": ["chunk-turmeric-hs-001"],
            "warnings": [],
            "alternative_codes": [
                {"code": "0910.30.00", "description": "Turmeric, ground — full WCO code"}
            ],
        })

    def _compliance_response(self) -> str:
        return json.dumps({
            "target_country": "Germany",
            "requirements": [
                {
                    "regulation_name": "EU Food Safety Regulation EC 1881/2006",
                    "authority": "European Commission",
                    "description": "Maximum residue limits for aflatoxins in spices (5 µg/kg).",
                    "mandatory": True,
                    "source_id": "chunk-eu-spice-002",
                },
                {
                    "regulation_name": "DGFT Foreign Trade Policy 2023",
                    "authority": "DGFT, India",
                    "description": "Turmeric export classified as Free. IEC mandatory.",
                    "mandatory": True,
                    "source_id": "chunk-dgft-export-003",
                },
            ],
            "export_restrictions": [],
            "import_restrictions": ["MRL compliance required"],
            "confidence": 0.91,
            "sources": ["chunk-eu-spice-002", "chunk-dgft-export-003"],
            "warnings": ["Verify current MRL levels before shipment."],
            "grounding_status": "SUFFICIENT",
        })

    def _document_response(self) -> str:
        return json.dumps({
            "required_documents": [
                {
                    "document_name": "Commercial Invoice",
                    "issuing_authority": "Exporter",
                    "mandatory": True,
                    "description": "Detailed invoice specifying goods, value, terms.",
                    "estimated_processing_days": 1,
                },
                {
                    "document_name": "Phytosanitary Certificate",
                    "issuing_authority": "APEDA / NPPO India",
                    "mandatory": True,
                    "description": "Required by EU for plant-based food imports.",
                    "estimated_processing_days": 5,
                },
                {
                    "document_name": "Certificate of Origin",
                    "issuing_authority": "DGFT / Export Promotion Council",
                    "mandatory": True,
                    "description": "Proves Indian origin for GSP/DCTS benefits.",
                    "estimated_processing_days": 3,
                },
                {
                    "document_name": "Bill of Lading / Airway Bill",
                    "issuing_authority": "Shipping/Airline Carrier",
                    "mandatory": True,
                    "description": "Transport document.",
                    "estimated_processing_days": 1,
                },
                {
                    "document_name": "Packing List",
                    "issuing_authority": "Exporter",
                    "mandatory": True,
                    "description": "Itemized list of shipment contents.",
                    "estimated_processing_days": 1,
                },
            ],
            "optional_documents": [
                {
                    "document_name": "Spices Board Quality Certificate",
                    "issuing_authority": "Spices Board of India",
                    "mandatory": False,
                    "description": "Enhances buyer confidence in quality.",
                    "estimated_processing_days": 7,
                }
            ],
            "confidence": 0.90,
            "sources": ["chunk-apeda-cert-005", "chunk-eu-spice-002"],
            "warnings": [],
        })

    def _certification_response(self) -> str:
        return json.dumps({
            "certifications": [
                {
                    "certification_name": "APEDA RCMC",
                    "issuing_body": "APEDA, India",
                    "mandatory": True,
                    "description": "Registration-cum-Membership Certificate. Required for export benefit claims.",
                    "estimated_cost_inr": 5000,
                    "validity_months": 60,
                },
                {
                    "certification_name": "IEC (Importer-Exporter Code)",
                    "issuing_body": "DGFT, India",
                    "mandatory": True,
                    "description": "Mandatory for all Indian exporters.",
                    "estimated_cost_inr": 500,
                    "validity_months": None,
                },
                {
                    "certification_name": "Organic Certification (Optional)",
                    "issuing_body": "APEDA / Accredited certifier",
                    "mandatory": False,
                    "description": "EU Organic label commands premium price in Germany.",
                    "estimated_cost_inr": 25000,
                    "validity_months": 12,
                },
            ],
            "confidence": 0.88,
            "sources": ["chunk-apeda-cert-005", "chunk-dgft-export-003"],
            "warnings": ["Verify RCMC validity before each shipment."],
        })

    def _market_response(self) -> str:
        return json.dumps({
            "target_country": "Germany",
            "market_size_usd": "~EUR 45 million (spices total, 2023)",
            "demand_trend": "Growing — driven by organic food and health supplement sectors",
            "key_buyers": [
                "Organic food wholesalers",
                "Pharmaceutical ingredient importers",
                "Ethnic food distributors",
                "Supermarket chains (REWE, Edeka)",
            ],
            "competitors": ["Vietnam", "Madagascar", "Peru"],
            "entry_barriers": [
                "Strict EU MRL compliance",
                "Organic certification preference",
                "Long-term buyer relationships required",
            ],
            "price_range_usd": "USD 1,200–2,500 per MT (depending on quality/grade)",
            "seasonal_demand": "Year-round with peaks in autumn/winter",
            "confidence": 0.82,
            "sources": ["chunk-germany-import-004"],
            "warnings": ["Market data is indicative — verify with current trade data."],
        })

    def _risk_response(self) -> str:
        return json.dumps({
            "overall_risk_level": "MEDIUM",
            "risk_score": 0.42,
            "risk_factors": [
                {
                    "risk_name": "MRL Rejection Risk",
                    "severity": "HIGH",
                    "description": "EU border rejection if aflatoxin/pesticide MRL exceeded.",
                    "mitigation": "Pre-shipment lab testing. Engage APEDA-approved testing lab.",
                },
                {
                    "risk_name": "Currency Risk",
                    "severity": "MEDIUM",
                    "description": "INR/EUR fluctuation affects realized margins.",
                    "mitigation": "Forward exchange contract with bank.",
                },
                {
                    "risk_name": "Logistics Delay",
                    "severity": "LOW",
                    "description": "Sea freight from India to Germany: 25–35 days.",
                    "mitigation": "Buffer stock planning. Multiple freight forwarders.",
                },
            ],
            "confidence": 0.85,
            "sources": ["chunk-eu-spice-002", "chunk-dgft-export-003"],
            "warnings": [],
        })

    def _planner_response(self) -> str:
        return json.dumps({
            "export_plan_summary": (
                "A structured 90-day export plan for Indian MSME exporting turmeric powder to Germany. "
                "Key steps: obtain IEC and RCMC, complete pre-shipment testing, secure phytosanitary "
                "certificate, negotiate with German buyer, and arrange sea freight."
            ),
            "steps": [
                {
                    "step_number": 1,
                    "title": "Obtain IEC (Importer-Exporter Code)",
                    "description": "Apply online via DGFT portal. Mandatory for all exports.",
                    "estimated_days": 7,
                    "estimated_cost_inr": 500,
                    "dependencies": [],
                },
                {
                    "step_number": 2,
                    "title": "Register with APEDA (RCMC)",
                    "description": "Obtain Registration-cum-Membership Certificate for export benefits.",
                    "estimated_days": 14,
                    "estimated_cost_inr": 5000,
                    "dependencies": [1],
                },
                {
                    "step_number": 3,
                    "title": "Pre-Shipment Quality Testing",
                    "description": "Test for aflatoxins, pesticide residues at NABL-accredited lab.",
                    "estimated_days": 10,
                    "estimated_cost_inr": 15000,
                    "dependencies": [],
                },
                {
                    "step_number": 4,
                    "title": "Obtain Phytosanitary Certificate",
                    "description": "Apply to APEDA/NPPO. Required by EU for plant-based food.",
                    "estimated_days": 5,
                    "estimated_cost_inr": 2000,
                    "dependencies": [3],
                },
                {
                    "step_number": 5,
                    "title": "Identify and Negotiate with German Buyer",
                    "description": "Use FIEO, German Chamber of Commerce, B2B trade portals.",
                    "estimated_days": 30,
                    "estimated_cost_inr": 10000,
                    "dependencies": [1],
                },
                {
                    "step_number": 6,
                    "title": "Arrange Freight and Insurance",
                    "description": "Sea freight (FOB/CIF). Cargo insurance mandatory.",
                    "estimated_days": 5,
                    "estimated_cost_inr": 50000,
                    "dependencies": [4, 5],
                },
                {
                    "step_number": 7,
                    "title": "Ship Consignment",
                    "description": "Load at port. Submit shipping bill via ICEGATE.",
                    "estimated_days": 35,
                    "estimated_cost_inr": None,
                    "dependencies": [6],
                },
            ],
            "total_estimated_days": 90,
            "total_estimated_cost_inr": 82500,
            "recommended_incoterms": "FOB (Free on Board) — exporter bears cost to Indian port",
            "recommended_payment_terms": "Letter of Credit (LC) or 30% advance + 70% on BL",
            "confidence": 0.88,
            "sources": [
                "chunk-turmeric-hs-001",
                "chunk-eu-spice-002",
                "chunk-dgft-export-003",
                "chunk-germany-import-004",
                "chunk-apeda-cert-005",
            ],
            "warnings": [
                "All cost estimates are indicative. Verify with current service providers.",
                "Regulatory requirements may change. Verify before each shipment.",
            ],
        })
