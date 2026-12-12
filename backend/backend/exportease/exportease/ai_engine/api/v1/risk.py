"""
ai_engine/api/v1/risk.py

POST /api/v1/ai/risk — Risk assessment only.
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
from ai_engine.agents.risk_agent import run_risk_agent
from ai_engine.safety.grounding import grounding_checker

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/v1/ai", tags=["AI — Risk"])


class RiskRequest(RequestEnvelope):
    query: str = Field(default="")
    product: Optional[str] = Field(default=None)
    hs_code: Optional[str] = Field(default=None)
    target_country: str = Field(description="Target export country.")


@router.post("/risk", response_model=ResponseEnvelope, summary="Export risk assessment")
async def risk(body: RiskRequest, request: Request):
    """Assess export risk factors for a product+country combination."""
    app_state = request.app.state
    inference = getattr(app_state, "inference", None)
    knowledge = getattr(app_state, "knowledge_client", None)
    if not inference or not knowledge:
        raise HTTPException(status_code=503, detail="Service not initialised.")

    agent_run_id = str(uuid4())
    state = make_initial_state(
        request_id=body.request_id, agent_run_id=agent_run_id, query=body.query,
        language=body.language.value if hasattr(body.language, "value") else str(body.language),
        target_country=body.target_country, project_id=body.project_id, user_id=body.user_id,
    )
    state["product_info"] = {"product_name": body.product or body.query}
    state["hs_result"] = {"hs_code": body.hs_code or ""}
    state["agent_confidences"] = {}

    tracer = AgentTracer(getattr(app_state, "backend_client", None))
    tracer.emit_request_received(state)
    state = await run_risk_agent(state, inference, knowledge, tracer, grounding_checker)

    result = state.get("risk_result", {})
    confidence = float(result.get("confidence", 0.0))
    return ResponseEnvelope(
        request_id=body.request_id, project_id=body.project_id,
        status=ResponseStatus.SUCCESS if not state.get("errors") else ResponseStatus.PARTIAL_SUCCESS,
        data={"risk": result, "agent_run_id": agent_run_id},
        confidence=confidence, sources=state.get("all_sources", []),
        warnings=state.get("warnings", []), errors=state.get("errors", []),
    )
