"""
ai_engine/api/v1/market.py

POST /api/v1/ai/market — Market intelligence only.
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
from ai_engine.agents.market_agent import run_market_agent
from ai_engine.safety.grounding import grounding_checker

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/v1/ai", tags=["AI — Market"])


class MarketRequest(RequestEnvelope):
    query: str = Field(default="")
    product: Optional[str] = Field(default=None)
    hs_code: Optional[str] = Field(default=None)
    target_country: str = Field(description="Target export country.")


@router.post("/market", response_model=ResponseEnvelope, summary="Market intelligence")
async def market(body: MarketRequest, request: Request):
    """Retrieve market intelligence for a product in a target country."""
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
    state = await run_market_agent(state, inference, knowledge, tracer, grounding_checker)

    result = state.get("market_result", {})
    confidence = float(result.get("confidence", 0.0))
    return ResponseEnvelope(
        request_id=body.request_id, project_id=body.project_id,
        status=ResponseStatus.SUCCESS if not state.get("errors") else ResponseStatus.PARTIAL_SUCCESS,
        data={"market": result, "agent_run_id": agent_run_id},
        confidence=confidence, sources=state.get("all_sources", []),
        warnings=state.get("warnings", []), errors=state.get("errors", []),
    )
