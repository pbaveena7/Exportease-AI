"""
ai_engine/api/v1/model.py

GET /api/v1/model/status — Model runtime status inspection.
"""

from fastapi import APIRouter, Request

from ai_engine.version import VERSION

router = APIRouter(prefix="/api/v1/model", tags=["Model"])


@router.get("/status", summary="Model runtime status")
async def model_status(request: Request):
    """
    Returns the operational status of the ML components.
    Used by System 3 to inspect AI readiness without accessing the filesystem.
    """
    app_state = request.app.state
    inference = getattr(app_state, "inference", None)
    
    # Check if we are running the real model or the mock
    is_mock = inference.is_mock if inference else True
    
    return {
        "model_loaded": inference is not None,
        "model_version": VERSION.model_version,
        "tokenizer_version": VERSION.tokenizer_version,
        "adapter_loaded": VERSION.adapter_version != "none",
        "device": "cpu" if is_mock else "cuda",  # simplified logic based on mock state
        "health": "ok" if inference else "unavailable"
    }
