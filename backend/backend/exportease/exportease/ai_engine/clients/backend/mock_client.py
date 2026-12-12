"""
ai_engine/clients/backend/mock_client.py

Mock Backend client — logs events instead of sending HTTP requests.
Used when MOCK_SERVICES=true or System 3 is unreachable.
"""

from __future__ import annotations

import logging
from typing import Any, Dict, List, Optional

from ai_engine.schemas.agent_trace import AgentEvent

from .interface import BackendClientInterface

logger = logging.getLogger(__name__)


class MockBackendClient(BackendClientInterface):
    """
    Mock Backend client.
    Logs events to the console; does not make HTTP calls.
    All events are recorded in-memory for test inspection.
    """

    def __init__(self):
        self._events: List[Dict] = []

    def is_mock(self) -> bool:
        return True

    async def check_connectivity(self) -> bool:
        logger.debug("MockBackendClient: connectivity check → True (mock)")
        return True

    async def push_agent_event(
        self,
        event: AgentEvent,
        request_id: Optional[str] = None,
    ) -> bool:
        data = event.model_dump(mode="json")
        self._events.append(data)
        logger.debug(
            f"[MOCK BACKEND] Event: agent={event.agent} "
            f"type={event.event_type} status={event.status}"
        )
        return True

    async def push_agent_events(
        self,
        events: List[AgentEvent],
        request_id: Optional[str] = None,
    ) -> bool:
        for event in events:
            await self.push_agent_event(event, request_id)
        return True

    async def notify_workflow_complete(
        self,
        agent_run_id: str,
        request_id: str,
        project_id: Optional[str],
        result: Dict[str, Any],
    ) -> bool:
        logger.debug(
            f"[MOCK BACKEND] Workflow complete: agent_run_id={agent_run_id} "
            f"request_id={request_id}"
        )
        return True

    def get_recorded_events(self) -> List[Dict]:
        """For test assertions — returns all events recorded since init."""
        return list(self._events)

    def clear_events(self) -> None:
        self._events.clear()
