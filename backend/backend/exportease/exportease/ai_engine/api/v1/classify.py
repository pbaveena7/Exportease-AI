"""
ai_engine/api/v1/classify.py

POST /api/v1/ai/classify — HS code classification only (single-agent).
"""
from __future__ import annotations
import logging
from uuid import uuid4
from typing import Optional

from fastapi import APIRouter, Request, HTTPException
from pydantic import Field

from ai_engine.schemas.common import RequestEnvelope, ResponseEnvelope, ResponseStatus
from ai_engine.agents.state import make_initial_state
from ai_engine.agents.tracer import AgentTracer
from ai_engine.agents.hs_agent import run_hs_agent
from ai_engine.safety.grounding import grounding_checker

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/v1/ai", tags=["AI — Classification"])


class ClassifyRequest(RequestEnvelope):
    query: str = Field(description="Product description to classify.")
    product: Optional[str] = Field(default=None)
    hsn_hint: Optional[str] = Field(default=None, description="Optional HS code hint.")


@router.post("/classify", response_model=ResponseEnvelope, summary="HS code classification")
async def classify(body: ClassifyRequest, request: Request):
    """Run only the HS Classification Agent on the given product."""
    app_state = request.app.state
    inference = getattr(app_state, "inference", None)
    knowledge = getattr(app_state, "knowledge_client", None)
    if not inference or not knowledge:
        raise HTTPException(status_code=503, detail="Service not initialised.")

    agent_run_id = str(uuid4())
    state = make_initial_state(
        request_id=body.request_id,
        agent_run_id=agent_run_id,
        query=body.query,
        language=body.language.value if hasattr(body.language, "value") else str(body.language),
        project_id=body.project_id,
        user_id=body.user_id,
    )
    state["product_info"] = {"product_name": body.product or body.query, "hsn_hint": body.hsn_hint or ""}
    state["agent_confidences"] = {}

    tracer = AgentTracer(getattr(app_state, "backend_client", None))
    tracer.emit_request_received(state)

    state = await run_hs_agent(state, inference, knowledge, tracer, grounding_checker)

    hs = state.get("hs_result", {})
    confidence = float(hs.get("confidence", 0.0))
    sources = state.get("all_sources", [])

    return ResponseEnvelope(
        request_id=body.request_id,
        project_id=body.project_id,
        status=ResponseStatus.SUCCESS if not state.get("errors") else ResponseStatus.PARTIAL_SUCCESS,
        data={"hs_classification": hs, "agent_run_id": agent_run_id},
        confidence=confidence,
        sources=sources,
        warnings=state.get("warnings", []),
        errors=state.get("errors", []),
    )
