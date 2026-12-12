"""
ai_engine/clients/knowledge/real_client.py

Real HTTP client for System 2 (EXPORT-EASE-KNOWLEDGE-V1).
Uses httpx async client. Validates all responses against KnowledgeResult schema.

Only used when REAL_SERVICES=true and System 2 is reachable.
"""

from __future__ import annotations

import logging
from typing import Dict, List, Optional

import httpx
from pydantic import ValidationError

from ai_engine.config import settings
from ai_engine.schemas.knowledge import KnowledgeFilters, KnowledgeResult

from .interface import KnowledgeClientInterface

logger = logging.getLogger(__name__)


class RealKnowledgeClient(KnowledgeClientInterface):
    """
    HTTP client for System 2 Knowledge/RAG service.
    All requests include the request_id for end-to-end tracing.
    """

    def __init__(self, base_url: Optional[str] = None):
        self._base_url = (base_url or settings.knowledge_service_url).rstrip("/")
        self._client = httpx.AsyncClient(
            base_url=self._base_url,
            timeout=30.0,
            headers={
                "Content-Type": "application/json",
                "X-Service-ID": "EXPORT-EASE-AI-ENGINE-V1",
                "X-API-Key": settings.knowledge_api_key,
            },
        )

    def is_mock(self) -> bool:
        return False

    async def check_connectivity(self) -> bool:
        """Probe System 2's health endpoint."""
        try:
            resp = await self._client.get("/health", timeout=5.0)
            ok = resp.status_code == 200
            if ok:
                logger.info(f"Knowledge service reachable at {self._base_url}")
            else:
                logger.warning(f"Knowledge service returned HTTP {resp.status_code}")
            return ok
        except Exception as e:
            logger.warning(f"Knowledge service unreachable at {self._base_url}: {e}")
            return False

    async def retrieve(
        self,
        query: str,
        top_k: int = 5,
        language: str = "en",
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        payload = {
            "query": query,
            "top_k": top_k,
            "language": language,
            "request_id": request_id,
            "api_version": "v1",
        }
        try:
            resp = await self._client.post("/v1/knowledge/search", json=payload)
            resp.raise_for_status()
            data = resp.json()
            return self._parse_results(data.get("results", []))
        except httpx.HTTPStatusError as e:
            logger.error(f"Knowledge retrieve failed: HTTP {e.response.status_code}")
            return []
        except Exception as e:
            logger.error(f"Knowledge retrieve error: {e}")
            return []

    async def retrieve_with_filters(
        self,
        query: str,
        filters: KnowledgeFilters,
        top_k: int = 5,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        payload = {
            "query": query,
            "top_k": top_k,
            "filters": filters.model_dump(exclude_none=True),
            "request_id": request_id,
            "api_version": "v1",
        }
        try:
            resp = await self._client.post("/v1/knowledge/search", json=payload)
            resp.raise_for_status()
            data = resp.json()
            return self._parse_results(data.get("results", []))
        except Exception as e:
            logger.error(f"Knowledge retrieve_with_filters error: {e}")
            return []

    async def get_evidence(
        self,
        query: str,
        context: Optional[Dict] = None,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        payload = {
            "query": query,
            "context": context or {},
            "request_id": request_id,
            "verified_only": True,
            "api_version": "v1",
        }
        try:
            # Map to Set 2 POST /v1/evidence which expects BatchEvidenceRequest if chunk_ids are known, 
            # or search with filters. Since this is query-based, we map to /v1/knowledge/search
            resp = await self._client.post("/v1/knowledge/search", json={"query": query, "filters": {"verification_status": "VERIFIED"}})
            resp.raise_for_status()
            data = resp.json()
            return self._parse_results(data.get("results", []))
        except Exception as e:
            logger.error(f"Knowledge get_evidence error: {e}")
            return []

    async def get_citations(
        self,
        chunk_ids: List[str],
        request_id: Optional[str] = None,
    ) -> List[Dict]:
        payload = {"chunk_ids": chunk_ids, "request_id": request_id, "api_version": "v1"}
        try:
            resp = await self._client.post("/v1/citations", json=payload)
            resp.raise_for_status()
            return resp.json()
        except Exception as e:
            logger.error(f"Knowledge get_citations error: {e}")
            return []

    async def get_confidence(
        self,
        query: str,
        results: List[KnowledgeResult],
        request_id: Optional[str] = None,
    ) -> float:
        payload = {
            "query": query,
            # Set 2 /v1/knowledge/confidence expects "results" as a list of RetrievalResult dicts
            "results": [r.model_dump() for r in results],
        }
        try:
            resp = await self._client.post("/v1/knowledge/confidence", json=payload)
            resp.raise_for_status()
            # Set 2 returns {"confidence_level": "HIGH"/"MEDIUM"/"LOW"/"INSUFFICIENT_GROUNDING"}
            # We map this back to a score float for System 1.
            level = resp.json().get("confidence_level", "INSUFFICIENT_GROUNDING")
            mapping = {"HIGH": 0.9, "MEDIUM": 0.7, "LOW": 0.4, "INSUFFICIENT_GROUNDING": 0.1}
            return float(mapping.get(level, 0.1))
        except Exception as e:
            logger.error(f"Knowledge get_confidence error: {e}")
            return 0.0

    def _parse_results(self, raw: list) -> List[KnowledgeResult]:
        """Parse and validate a list of raw dicts into KnowledgeResult objects."""
        results = []
        for item in raw:
            try:
                results.append(KnowledgeResult(**item))
            except (ValidationError, TypeError) as e:
                logger.warning(f"Skipping invalid KnowledgeResult: {e}")
        return results

    async def aclose(self) -> None:
        await self._client.aclose()
