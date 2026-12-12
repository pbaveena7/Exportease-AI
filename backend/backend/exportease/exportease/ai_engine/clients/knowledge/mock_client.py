"""
ai_engine/clients/knowledge/mock_client.py

Typed mock client for System 2 Knowledge/RAG service.
Returns realistic, domain-correct mock data for the canonical demo:
    "I want to export turmeric powder to Germany."

Rules:
- All returned objects are valid KnowledgeResult instances
- NEVER change the schema to accommodate the mock
- Mock data reflects real-world turmeric export context
- Used when MOCK_SERVICES=true or System 2 is unreachable
"""

from __future__ import annotations

import logging
from typing import Dict, List, Optional
from uuid import uuid4

from ai_engine.schemas.knowledge import KnowledgeFilters, KnowledgeResult
from ai_engine.schemas.common import VerificationStatus

from .interface import KnowledgeClientInterface

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Mock knowledge chunks — turmeric powder export to Germany
# ---------------------------------------------------------------------------

MOCK_TURMERIC_CHUNKS: List[Dict] = [
    {
        "chunk_id": "chunk-turmeric-hs-001",
        "document_id": "doc-hs-nomenclature-2024",
        "source_id": "src-wco-hs-2024",
        "text": (
            "HS Code 0910.30: Turmeric (Curcuma). "
            "This heading covers fresh, frozen, dried, whether or not ground turmeric. "
            "Turmeric powder classifies under 0910.30.00 in the WCO Harmonized System 2024. "
            "India DGFT export policy: Free (no restriction)."
        ),
        "score": 0.97,
        "authority": "World Customs Organization",
        "title": "Harmonized System Nomenclature 2024 — Chapter 09",
        "page": "142",
        "section": "Chapter 09 — Coffee, Tea, Maté and Spices",
        "country": None,
        "product": "turmeric",
        "hs_code": "0910.30",
        "language": "en",
        "publication_date": "2024-01-01",
        "effective_date": "2024-01-01",
        "verification_status": "VERIFIED",
    },
    {
        "chunk_id": "chunk-eu-spice-002",
        "document_id": "doc-eu-food-safety-2024",
        "source_id": "src-eu-commission-food",
        "text": (
            "EU Regulation (EC) No 396/2005 sets maximum residue limits (MRLs) for pesticides "
            "in food including spices. For turmeric (Curcuma longa), the MRL for aflatoxins "
            "is 5 µg/kg (ppb) as per EU Regulation 1881/2006. "
            "Imports into Germany must comply with EU food safety standards. "
            "A phytosanitary certificate from APEDA/NPPO India is required."
        ),
        "score": 0.93,
        "authority": "European Commission",
        "title": "EU Food Safety Regulations for Spice Imports",
        "page": "34",
        "section": "Part III — Spices and Herbs",
        "country": "DE",
        "product": "turmeric",
        "hs_code": "0910.30",
        "language": "en",
        "publication_date": "2024-03-15",
        "effective_date": "2024-03-15",
        "verification_status": "VERIFIED",
    },
    {
        "chunk_id": "chunk-dgft-export-003",
        "document_id": "doc-dgft-policy-2024",
        "source_id": "src-dgft-india",
        "text": (
            "DGFT Foreign Trade Policy 2023: Turmeric (HS 0910.30) is categorized as 'Free' "
            "for export from India. No export license required. "
            "An Importer-Exporter Code (IEC) is mandatory for all Indian exporters. "
            "APEDA regulates the quality of spice exports. "
            "Spices Board of India certification recommended for quality assurance."
        ),
        "score": 0.91,
        "authority": "Directorate General of Foreign Trade (DGFT), India",
        "title": "Foreign Trade Policy 2023-2028",
        "page": "88",
        "section": "Schedule 2 — Export Policy",
        "country": "IN",
        "product": "turmeric",
        "hs_code": "0910.30",
        "language": "en",
        "publication_date": "2023-04-01",
        "effective_date": "2023-04-01",
        "verification_status": "VERIFIED",
    },
    {
        "chunk_id": "chunk-germany-import-004",
        "document_id": "doc-germany-customs-2024",
        "source_id": "src-destatis-germany",
        "text": (
            "Germany imported approximately EUR 45 million worth of spices in 2023. "
            "Turmeric is among the top 5 imported spices. "
            "Key German importers include organic food wholesalers and pharmaceutical ingredient buyers. "
            "German tariff for turmeric (0910.30) from India: 0% under EU-India trade arrangements "
            "(subject to GSP/DCTS applicable at time of export)."
        ),
        "score": 0.88,
        "authority": "Destatis / German Federal Statistical Office",
        "title": "Germany Trade in Spices 2023",
        "page": "12",
        "section": "Import Statistics — Spices",
        "country": "DE",
        "product": "turmeric",
        "hs_code": "0910.30",
        "language": "en",
        "publication_date": "2024-02-01",
        "effective_date": "2024-02-01",
        "verification_status": "VERIFIED",
    },
    {
        "chunk_id": "chunk-apeda-cert-005",
        "document_id": "doc-apeda-export-cert",
        "source_id": "src-apeda-india",
        "text": (
            "APEDA (Agricultural and Processed Food Products Export Development Authority) "
            "is the designated authority for issuing Phytosanitary Certificates for spice exports from India. "
            "For turmeric exports to EU member states including Germany, a Phytosanitary Certificate "
            "is mandatory. APEDA also provides RCMC (Registration-cum-Membership Certificate) "
            "which is required for claiming export benefits."
        ),
        "score": 0.89,
        "authority": "APEDA, Ministry of Commerce and Industry, India",
        "title": "APEDA Export Certification — Spices",
        "page": "7",
        "section": "Certification Requirements",
        "country": "IN",
        "product": "turmeric",
        "hs_code": "0910.30",
        "language": "en",
        "publication_date": "2024-01-10",
        "effective_date": "2024-01-10",
        "verification_status": "VERIFIED",
    },
]


def _make_result(chunk: Dict) -> KnowledgeResult:
    return KnowledgeResult(**chunk)


class MockKnowledgeClient(KnowledgeClientInterface):
    """
    Typed mock for System 2.
    Returns realistic turmeric/Germany export knowledge chunks.
    Schema is identical to what the real client returns.
    """

    def is_mock(self) -> bool:
        return True

    async def check_connectivity(self) -> bool:
        """Mock always reports as connected (simulated)."""
        logger.debug("MockKnowledgeClient: connectivity check → True (mock)")
        return True

    async def retrieve(
        self,
        query: str,
        top_k: int = 5,
        language: str = "en",
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        logger.debug(f"MockKnowledgeClient.retrieve: query='{query[:60]}...' top_k={top_k}")
        results = [_make_result(c) for c in MOCK_TURMERIC_CHUNKS[:top_k]]
        return results

    async def retrieve_with_filters(
        self,
        query: str,
        filters: KnowledgeFilters,
        top_k: int = 5,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        logger.debug(f"MockKnowledgeClient.retrieve_with_filters: query='{query[:60]}'")
        results = [_make_result(c) for c in MOCK_TURMERIC_CHUNKS]
        # Apply country filter if present
        if filters.country:
            results = [r for r in results if r.country == filters.country or r.country is None]
        if filters.hs_code:
            results = [r for r in results if r.hs_code and r.hs_code.startswith(filters.hs_code[:4])]
        return results[:top_k]

    async def get_evidence(
        self,
        query: str,
        context: Optional[Dict] = None,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        """Returns only VERIFIED chunks (all mock chunks are VERIFIED)."""
        logger.debug(f"MockKnowledgeClient.get_evidence: query='{query[:60]}'")
        return [_make_result(c) for c in MOCK_TURMERIC_CHUNKS if c["verification_status"] == "VERIFIED"]

    async def get_citations(
        self,
        chunk_ids: List[str],
        request_id: Optional[str] = None,
    ) -> List[Dict]:
        logger.debug(f"MockKnowledgeClient.get_citations: {len(chunk_ids)} chunk_ids")
        citations = []
        for chunk in MOCK_TURMERIC_CHUNKS:
            if chunk["chunk_id"] in chunk_ids:
                citations.append({
                    "citation_id": f"cit-{chunk['chunk_id']}",
                    "chunk_id": chunk["chunk_id"],
                    "document_id": chunk["document_id"],
                    "source_id": chunk["source_id"],
                    "title": chunk["title"],
                    "authority": chunk["authority"],
                    "page": chunk["page"],
                    "url": None,  # URL not invented — would come from real source registry
                })
        return citations

    async def get_confidence(
        self,
        query: str,
        results: List[KnowledgeResult],
        request_id: Optional[str] = None,
    ) -> float:
        """Return mock confidence based on number of verified results."""
        verified = [r for r in results if r.is_verified]
        if not verified:
            return 0.0
        avg_score = sum(r.score for r in verified) / len(verified)
        return round(avg_score, 3)
