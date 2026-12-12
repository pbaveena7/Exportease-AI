"""
ai_engine/api/health.py

Health, readiness, and basic version endpoints.
These are always available and do not require authentication.

GET /health   — liveness probe (always returns 200 if service is up)
GET /ready    — readiness probe (checks model + external client connectivity)
GET /version  — basic system version info
"""

from __future__ import annotations

import logging
from datetime import datetime, timezone

from fastapi import APIRouter, Request, HTTPException
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Liveness probe")
async def health():
    """
    Liveness probe.
    Returns 200 if the service process is running.
    Does not check external dependencies.
    """
    return {
        "status": "ok",
        "service": "EXPORT-EASE-AI-ENGINE-V1",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@router.get("/ready", summary="Readiness probe")
async def ready(request: Request):
    """
    K8s readiness probe. Fails if dependencies are unavailable
    or if model components are incompatible.
    """
    app_state = request.app.state
    inference = getattr(app_state, "inference", None)
    
    # 1. Basic readiness
    if not inference:
        raise HTTPException(status_code=503, detail="Inference engine not loaded")
        
    # 2. Compatibility Validation (Prompt 03)
    from ai_engine.version import VERSION
    # Tokenizer must match model family
    if not VERSION.tokenizer_version.startswith(VERSION.model_family):
        raise HTTPException(
            status_code=503, 
            detail=f"Incompatible combination: Tokenizer {VERSION.tokenizer_version} does not match model {VERSION.model_family}"
        )

    state = app_state

    checks = {}

    # Model loaded?
    checks["model_loaded"] = inference is not None
    checks["model_is_mock"] = inference.is_mock if inference else None

    # Knowledge client
    knowledge = getattr(state, "knowledge_client", None)
    if knowledge:
        try:
            checks["knowledge_service"] = await knowledge.check_connectivity()
        except Exception:
            checks["knowledge_service"] = False
    else:
        checks["knowledge_service"] = False

    # Backend client
    backend = getattr(state, "backend_client", None)
    if backend:
        try:
            checks["backend_service"] = await backend.check_connectivity()
        except Exception:
            checks["backend_service"] = False
    else:
        checks["backend_service"] = False

    # Contracts loaded?
    from ai_engine.contracts.loader import is_loaded, get_contracts_version
    checks["contracts_loaded"] = is_loaded()
    checks["contracts_version"] = get_contracts_version()

    all_ready = checks["model_loaded"] and checks["contracts_loaded"]
    http_status = 200 if all_ready else 503

    return JSONResponse(
        status_code=http_status,
        content={
            "ready": all_ready,
            "checks": checks,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
    )


@router.get("/version", summary="Basic version info")
async def version_basic():
    """
    Basic system version.
    Returns system ID, version, and API version.
    Full metadata is at GET /api/v1/version.
    """
    from ai_engine.version import VERSION
    return {
        "system_id": VERSION.system_id,
        "system_version": VERSION.system_version,
        "api_version": VERSION.api_version,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
