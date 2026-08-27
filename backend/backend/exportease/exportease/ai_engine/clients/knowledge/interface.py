"""
ai_engine/clients/knowledge/interface.py

Abstract interface for the Knowledge service client.
Both the real HTTP client and the mock client implement this.

System 1 MUST use only this interface — never access Qdrant directly.
"""

from __future__ import annotations

from abc import abstractmethod
from typing import Dict, List, Optional

from ai_engine.clients.base import BaseServiceClient
from ai_engine.schemas.knowledge import KnowledgeFilters, KnowledgeResult


class KnowledgeClientInterface(BaseServiceClient):
    """
    Interface for communicating with System 2 (EXPORT-EASE-KNOWLEDGE-V1).

    All operations mirror the expected Knowledge API operations:
    - retrieve()
    - retrieve_with_filters()
    - get_evidence()
    - get_citations()
    - get_confidence()

    NEVER access Qdrant directly from System 1.
    """

    @abstractmethod
    async def retrieve(
        self,
        query: str,
        top_k: int = 5,
        language: str = "en",
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        """
        Basic retrieval: given a query, return the top-k most relevant chunks.

        Args:
            query: The retrieval query string.
            top_k: Maximum number of chunks to return.
            language: Preferred language for results.
            request_id: Propagated for tracing.

        Returns:
            List of KnowledgeResult objects. Empty list if nothing found.
        """
        ...

    @abstractmethod
    async def retrieve_with_filters(
        self,
        query: str,
        filters: KnowledgeFilters,
        top_k: int = 5,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        """
        Filtered retrieval: apply metadata filters (country, hs_code, etc.).
        """
        ...

    @abstractmethod
    async def get_evidence(
        self,
        query: str,
        context: Optional[Dict] = None,
        request_id: Optional[str] = None,
    ) -> List[KnowledgeResult]:
        """
        Evidence retrieval for grounding: returns only VERIFIED chunks.
        """
        ...

    @abstractmethod
    async def get_citations(
        self,
        chunk_ids: List[str],
        request_id: Optional[str] = None,
    ) -> List[Dict]:
        """
        Fetch citation metadata for given chunk IDs.
        """
        ...

    @abstractmethod
    async def get_confidence(
        self,
        query: str,
        results: List[KnowledgeResult],
        request_id: Optional[str] = None,
    ) -> float:
        """
        Ask the Knowledge service for an overall confidence score
        given the query and retrieved results.
        """
        ...
