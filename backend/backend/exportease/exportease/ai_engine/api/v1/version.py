"""
ai_engine/api/v1/version.py

GET /api/v1/version — full model/agent/adapter version metadata.
"""

from __future__ import annotations

from fastapi import APIRouter

from ai_engine.version import VERSION
from ai_engine.model.adapter_registry import adapter_registry

router = APIRouter(prefix="/api/v1", tags=["Version"])


@router.get("/version", summary="Detailed component version metadata")
async def version_detail():
    """
    Returns the full version metadata for all independently versioned
    components: API, model, adapter, tokenizer, prompts, agents, contracts.
    """
    data = VERSION.to_dict()
    
    # Expose the flat keys explicitly requested by Prompt 03
    response = {
        "ai_service_version": VERSION.system_version,
        "api_version": VERSION.api_version,
        "model_version": VERSION.model_version,
        "adapter_version": VERSION.adapter_version,
        "tokenizer_version": VERSION.tokenizer_version,
        "detailed_metadata": data,
        "adapter_registry": adapter_registry.to_dict()
    }
    return response
