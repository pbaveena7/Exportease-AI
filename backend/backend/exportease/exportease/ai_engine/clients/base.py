"""
ai_engine/clients/base.py

Abstract base class shared by all external service clients.
Enforces the real/mock pattern across all clients.
"""

from __future__ import annotations

from abc import ABC, abstractmethod


class BaseServiceClient(ABC):
    """
    Abstract base for all external service clients.

    Every client must implement:
    - check_connectivity(): verify the service is reachable
    - is_mock(): returns True for mock clients
    """

    @abstractmethod
    async def check_connectivity(self) -> bool:
        """
        Probe the external service.
        Returns True if the service responded successfully, False otherwise.
        Does NOT raise — returns False on any failure.
        """
        ...

    @abstractmethod
    def is_mock(self) -> bool:
        """Returns True if this is a mock client (not a real HTTP client)."""
        ...

    def client_name(self) -> str:
        """Human-readable client name for logging."""
        return self.__class__.__name__
