"""
ai_engine/model/adapter_registry.py

Registry for tracking loaded QLoRA adapters.
Updated when an adapter is loaded via model/loader.py.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Dict, List, Optional

logger = logging.getLogger(__name__)


@dataclass
class AdapterRecord:
    """Metadata about a loaded QLoRA adapter."""
    version: str
    path: str
    base_model: str
    loaded_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    dataset_version: str = "none"
    training_steps: Optional[int] = None
    notes: str = ""


class AdapterRegistry:
    """
    Tracks QLoRA adapters loaded during this session.
    In production, adapters correspond to fine-tuning runs
    on Indian MSME export domain data.
    """

    def __init__(self):
        self._records: List[AdapterRecord] = []
        self._active: Optional[AdapterRecord] = None

    def register(self, record: AdapterRecord) -> None:
        self._records.append(record)
        self._active = record
        logger.info(
            f"Adapter registered: version={record.version} "
            f"path={record.path} base_model={record.base_model}"
        )

    @property
    def active(self) -> Optional[AdapterRecord]:
        return self._active

    @property
    def history(self) -> List[AdapterRecord]:
        return list(self._records)

    def to_dict(self) -> Dict:
        if not self._active:
            return {"active_adapter": None, "history": []}
        return {
            "active_adapter": {
                "version": self._active.version,
                "path": self._active.path,
                "base_model": self._active.base_model,
                "loaded_at": self._active.loaded_at,
                "dataset_version": self._active.dataset_version,
            },
            "history": [
                {"version": r.version, "loaded_at": r.loaded_at}
                for r in self._records
            ],
        }


# Global registry singleton
adapter_registry = AdapterRegistry()
