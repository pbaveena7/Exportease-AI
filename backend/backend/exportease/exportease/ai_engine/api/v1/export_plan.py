"""
ai_engine/api/v1/export_plan.py

POST /api/v1/ai/export-plan — Full export plan (planner agent only, with pre-populated inputs).
"""
from __future__ import annotations
import logging
from uuid import uuid4
from typing import Optional, Dict, Any

from fastapi import APIRouter, Request, HTTPException
from pydantic import Field

from ai_engine.schemas.common import RequestEnvelope, ResponseEnvelope, ResponseStatus
from ai_engine.agents.state import make_initial_state
from ai_engine.agents.tracer import AgentTracer
from ai_engine.agents.planner_agent import run_planner_agent
from ai_engine.safety.grounding import grounding_checker
from ai_engine.safety.confidence import ConfidenceEvaluator

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/v1/ai", tags=["AI — Export Plan"])


class ExportPlanRequest(RequestEnvelope):
    query: str = Field(default="")
    product: Optional[str] = Field(default=None)
    hs_code: Optional[str] = Field(default=None)
    target_country: str = Field(description="Target export country.")
    # Optionally pre-populate from prior agent results
    product_info: Optional[Dict[str, Any]] = Field(default=None)
    hs_result: Optional[Dict[str, Any]] = Field(default=None)
    compliance_result: Optional[Dict[str, Any]] = Field(default=None)
    document_result: Optional[Dict[str, Any]] = Field(default=None)
    certification_result: Optional[Dict[str, Any]] = Field(default=None)
    market_result: Optional[Dict[str, Any]] = Field(default=None)
    risk_result: Optional[Dict[str, Any]] = Field(default=None)


@router.post("/export-plan", response_model=ResponseEnvelope, summary="Export plan generation")
async def export_plan(body: ExportPlanRequest, request: Request):
    """Generate a step-by-step export plan. Accepts pre-populated agent results."""
    app_state = request.app.state
    inference = getattr(app_state, "inference", None)
    knowledge = getattr(app_state, "knowledge_client", None)
    if not inference or not knowledge:
        raise HTTPException(status_code=503, detail="Service not initialised.")

    agent_run_id = str(uuid4())
    lang = body.language.value if hasattr(body.language, "value") else str(body.language)
    state = make_initial_state(
        request_id=body.request_id, agent_run_id=agent_run_id, query=body.query,
        language=lang, target_country=body.target_country,
        project_id=body.project_id, user_id=body.user_id,
    )
    state["product_info"] = body.product_info or {"product_name": body.product or body.query}
    state["hs_result"] = body.hs_result or {"hs_code": body.hs_code or ""}
    state["compliance_result"] = body.compliance_result or {}
    state["document_result"] = body.document_result or {}
    state["certification_result"] = body.certification_result or {}
    state["market_result"] = body.market_result or {}
    state["risk_result"] = body.risk_result or {}
    state["agent_confidences"] = {}

    tracer = AgentTracer(getattr(app_state, "backend_client", None))
    tracer.emit_request_received(state)
    state = await run_planner_agent(state, inference, knowledge, tracer, grounding_checker)

    result = state.get("export_plan", {})
    confidence = float(result.get("confidence", 0.0))
    return ResponseEnvelope(
        request_id=body.request_id, project_id=body.project_id,
        status=ResponseStatus.SUCCESS if not state.get("errors") else ResponseStatus.PARTIAL_SUCCESS,
        data={"export_plan": result, "agent_run_id": agent_run_id,
              "agent_events": [e.model_dump(mode="json") for e in state.get("events", [])]},
        confidence=confidence, sources=state.get("all_sources", []),
        warnings=state.get("warnings", []), errors=state.get("errors", []),
    )
