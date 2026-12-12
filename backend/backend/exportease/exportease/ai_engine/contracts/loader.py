"""
ai_engine/contracts/loader.py

Loads and validates the shared ExportEase contract schemas.
Reads from the local contracts/ directory (or git URL if configured).

Called at application startup by ai_engine/main.py.
"""

from __future__ import annotations

import json
import logging
import os
from pathlib import Path
from typing import Any, Dict, Optional

logger = logging.getLogger(__name__)

# Contract file names expected under contracts/v1/
REQUIRED_CONTRACT_FILES = [
    "identifiers.json",
    "request_envelope.json",
    "response_envelope.json",
    "agent_trace.json",
    "knowledge_result.json",
    "event_types.json",
]

# Loaded contracts cache
_contracts: Dict[str, Dict[str, Any]] = {}
_contracts_version: Optional[str] = None
_contracts_loaded: bool = False


def load_contracts(contracts_dir: str) -> Dict[str, Any]:
    """
    Load all contract schemas from the contracts directory.

    Args:
        contracts_dir: Absolute path to the contracts/ directory.

    Returns:
        Dict mapping contract name → parsed JSON schema.

    Raises:
        FileNotFoundError: If contracts directory or required files are missing.
        ValueError: If contracts version cannot be determined.
    """
    global _contracts, _contracts_version, _contracts_loaded

    contracts_path = Path(contracts_dir)

    if not contracts_path.exists():
        raise FileNotFoundError(
            f"Contracts directory not found: {contracts_path}. "
            f"Set EXPORTEASE_CONTRACTS_PATH env var to the correct location."
        )

    # Read version
    version_file = contracts_path / "VERSION"
    if version_file.exists():
        _contracts_version = version_file.read_text().strip()
        logger.info(f"Contracts version: {_contracts_version}")
    else:
        logger.warning("contracts/VERSION file not found. Proceeding without version check.")
        _contracts_version = "unknown"

    # Load v1 schemas
    v1_path = contracts_path / "v1"
    if not v1_path.exists():
        raise FileNotFoundError(
            f"contracts/v1/ directory not found at {v1_path}. "
            "The contracts directory must contain a 'v1' subdirectory."
        )

    loaded = {}
    missing = []

    for filename in REQUIRED_CONTRACT_FILES:
        filepath = v1_path / filename
        if not filepath.exists():
            missing.append(filename)
            continue
        try:
            with open(filepath, "r", encoding="utf-8") as f:
                schema = json.load(f)
            contract_name = filename.replace(".json", "")
            loaded[contract_name] = schema
            logger.debug(f"Loaded contract: {contract_name}")
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON in contract file {filename}: {e}") from e

    if missing:
        raise FileNotFoundError(
            f"Missing required contract files in contracts/v1/: {missing}"
        )

    _contracts = loaded
    _contracts_loaded = True
    logger.info(f"Loaded {len(loaded)} contract schemas (version: {_contracts_version})")
    return loaded


def get_contract(name: str) -> Dict[str, Any]:
    """
    Get a loaded contract schema by name (without .json extension).
    e.g. get_contract("request_envelope")
    """
    if not _contracts_loaded:
        raise RuntimeError(
            "Contracts have not been loaded. Call load_contracts() at startup."
        )
    if name not in _contracts:
        raise KeyError(f"Contract '{name}' not found. Available: {list(_contracts.keys())}")
    return _contracts[name]


def get_contracts_version() -> Optional[str]:
    """Return the loaded contracts version string."""
    return _contracts_version


def is_loaded() -> bool:
    """True if contracts have been successfully loaded."""
    return _contracts_loaded


def get_all_contracts() -> Dict[str, Any]:
    """Return all loaded contracts."""
    return dict(_contracts)
