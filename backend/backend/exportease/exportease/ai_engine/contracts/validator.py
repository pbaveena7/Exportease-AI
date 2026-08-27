"""
ai_engine/contracts/validator.py

Validates Pydantic schemas against the loaded JSON contracts.
Ensures that the Python models remain in sync with the authoritative JSON contracts.

Run at startup and in contract tests.
"""

from __future__ import annotations

import logging
from typing import Any, Dict, List

from .loader import get_contract, is_loaded

logger = logging.getLogger(__name__)


class ContractValidationError(Exception):
    """Raised when a Pydantic schema does not match the expected contract."""
    pass


def validate_field_presence(
    schema_name: str,
    pydantic_fields: Dict[str, Any],
    required_only: bool = True,
) -> List[str]:
    """
    Check that all required contract fields are present in the Pydantic model.

    Returns:
        List of missing field names. Empty list means validation passed.
    """
    if not is_loaded():
        logger.warning("Contracts not loaded — skipping field validation.")
        return []

    contract = get_contract(schema_name)
    contract_properties = contract.get("properties", {})
    contract_required = contract.get("required", [])

    fields_to_check = contract_required if required_only else list(contract_properties.keys())
    missing = [f for f in fields_to_check if f not in pydantic_fields]

    if missing:
        logger.error(
            f"Contract violation in '{schema_name}': missing fields {missing}"
        )
    return missing


def validate_event_types(event_types_enum_values: List[str]) -> List[str]:
    """
    Validate that all event types in the Python EventType enum match the contract.

    Returns:
        List of contract event types NOT present in the enum. Empty = valid.
    """
    if not is_loaded():
        return []

    contract = get_contract("event_types")
    contract_types = [e["name"] for e in contract.get("event_types", [])]
    missing = [t for t in contract_types if t not in event_types_enum_values]

    if missing:
        logger.error(f"EventType enum is missing contract event types: {missing}")
    return missing


def validate_identifiers(model_fields: Dict[str, Any]) -> List[str]:
    """
    Validate that the model supports all critical identifiers defined in the contract.

    Returns:
        List of critical identifiers not present in model_fields.
    """
    if not is_loaded():
        return []

    contract = get_contract("identifiers")
    critical = contract.get("critical_identifiers", [])
    missing = [idf for idf in critical if idf not in model_fields]

    if missing:
        logger.warning(f"Model is missing critical identifiers: {missing}")
    return missing


def run_all_validations() -> Dict[str, List[str]]:
    """
    Run all contract validations at startup.
    Returns a dict of schema_name → list of violations.
    An empty list per schema means that schema is valid.
    """
    from ai_engine.schemas.common import RequestEnvelope, ResponseEnvelope
    from ai_engine.schemas.agent_trace import AgentEvent, EventType
    from ai_engine.schemas.knowledge import KnowledgeResult

    results: Dict[str, List[str]] = {}

    # Validate RequestEnvelope
    req_fields = RequestEnvelope.model_fields
    results["request_envelope"] = validate_field_presence(
        "request_envelope", {k: True for k in req_fields}
    )

    # Validate ResponseEnvelope
    resp_fields = ResponseEnvelope.model_fields
    results["response_envelope"] = validate_field_presence(
        "response_envelope", {k: True for k in resp_fields}
    )

    # Validate AgentEvent
    event_fields = AgentEvent.model_fields
    results["agent_trace"] = validate_field_presence(
        "agent_trace", {k: True for k in event_fields}
    )

    # Validate EventType enum
    enum_values = [e.value for e in EventType]
    results["event_types"] = validate_event_types(enum_values)

    # Validate KnowledgeResult
    kr_fields = KnowledgeResult.model_fields
    results["knowledge_result"] = validate_field_presence(
        "knowledge_result", {k: True for k in kr_fields}
    )

    # Summary
    total_violations = sum(len(v) for v in results.values())
    if total_violations == 0:
        logger.info("All contract validations passed.")
    else:
        logger.error(
            f"Contract validation found {total_violations} violation(s): {results}"
        )

    return results
