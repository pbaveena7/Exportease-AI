"""
ai_engine/datasets/schema.py

Defines the canonical training record schema produced by SYSTEM 2.
"""

from typing import List, Optional, Any
from pydantic import BaseModel, Field

class TrainingEvidence(BaseModel):
    chunk_id: str
    content: str
    relevance_score: Optional[float] = None

class CanonicalTrainingRecord(BaseModel):
    """
    The exact canonical schema produced by SYSTEM 2 for fine-tuning.
    We must not silently modify incompatible records.
    """
    instruction: str = Field(..., description="The system or user instruction")
    input: str = Field(..., description="The input context or query")
    output: str = Field(..., description="The desired model output")
    source_ids: List[str] = Field(default_factory=list, description="IDs of the source documents")
    evidence: List[TrainingEvidence] = Field(default_factory=list, description="Evidence chunks from the Knowledge Service")
