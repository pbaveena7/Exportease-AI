"""
ai_engine/clients/backend/interface.py

Abstract interface for the Backend service client (System 3).
System 1 can push agent events and results back to System 3.
"""

from __future__ import annotations

from abc import abstractmethod
from typing import Any, Dict, List, Optional

from ai_engine.clients.base import BaseServiceClient
from ai_engine.schemas.agent_trace import AgentEvent


class BackendClientInterface(BaseServiceClient):
    """
    Interface for communicating with System 3 (EXPORT-EASE-BACKEND-V1).

    System 1 uses this to:
    - Push agent trace events for storage and WebSocket forwarding
    - Notify the backend of completed workflow results
    """

    @abstractmethod
    async def push_agent_event(
        self,
        event: AgentEvent,
        request_id: Optional[str] = None,
    ) -> bool:
        """
        Push a single agent event to System 3.
        System 3 will forward this via WebSocket to the frontend.

        Returns True on success, False on failure.
        """
        ...

    @abstractmethod
    async def push_agent_events(
        self,
        events: List[AgentEvent],
        request_id: Optional[str] = None,
    ) -> bool:
        """Push a batch of agent events."""
        ...

    @abstractmethod
    async def notify_workflow_complete(
        self,
        agent_run_id: str,
        request_id: str,
        project_id: Optional[str],
        result: Dict[str, Any],
    ) -> bool:
        """Notify System 3 that a workflow run is complete."""
        ...
