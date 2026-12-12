"""
ai_engine/clients/backend/real_client.py

Real HTTP client for System 3 (EXPORT-EASE-BACKEND-V1).
Used when REAL_SERVICES=true and System 3 is running.
"""

from __future__ import annotations

import logging
from typing import Any, Dict, List, Optional

import httpx

from ai_engine.config import settings
from ai_engine.schemas.agent_trace import AgentEvent

from .interface import BackendClientInterface

logger = logging.getLogger(__name__)


class RealBackendClient(BackendClientInterface):
    """HTTP client for System 3 Backend service."""

    def __init__(self, base_url: Optional[str] = None):
        self._base_url = (base_url or settings.backend_service_url).rstrip("/")
        self._client = httpx.AsyncClient(
            base_url=self._base_url,
            timeout=10.0,
            headers={
                "Content-Type": "application/json",
                "X-Service-ID": "EXPORT-EASE-AI-ENGINE-V1",
            },
        )

    def is_mock(self) -> bool:
        return False

    async def check_connectivity(self) -> bool:
        try:
            resp = await self._client.get("/health", timeout=5.0)
            ok = resp.status_code == 200
            if ok:
                logger.info(f"Backend service reachable at {self._base_url}")
            else:
                logger.warning(f"Backend service returned HTTP {resp.status_code}")
            return ok
        except Exception as e:
            logger.warning(f"Backend service unreachable at {self._base_url}: {e}")
            return False

    async def push_agent_event(
        self,
        event: AgentEvent,
        request_id: Optional[str] = None,
    ) -> bool:
        try:
            resp = await self._client.post(
                "/api/v1/ai/events",
                json=event.model_dump(mode="json"),
            )
            return resp.status_code in (200, 201, 202)
        except Exception as e:
            logger.error(f"Failed to push agent event: {e}")
            return False

    async def push_agent_events(
        self,
        events: List[AgentEvent],
        request_id: Optional[str] = None,
    ) -> bool:
        try:
            payload = [e.model_dump(mode="json") for e in events]
            resp = await self._client.post("/api/v1/ai/events/batch", json={"events": payload})
            return resp.status_code in (200, 201, 202)
        except Exception as e:
            logger.error(f"Failed to push agent events batch: {e}")
            return False

    async def notify_workflow_complete(
        self,
        agent_run_id: str,
        request_id: str,
        project_id: Optional[str],
        result: Dict[str, Any],
    ) -> bool:
        try:
            payload = {
                "agent_run_id": agent_run_id,
                "request_id": request_id,
                "project_id": project_id,
                "result": result,
                "api_version": "v1",
            }
            resp = await self._client.post("/api/v1/ai/workflow/complete", json=payload)
            return resp.status_code in (200, 201, 202)
        except Exception as e:
            logger.error(f"Failed to notify workflow complete: {e}")
            return False

    async def aclose(self) -> None:
        await self._client.aclose()
