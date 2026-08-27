"""
ai_engine/api/v1/tokenizer.py

GET /api/v1/tokenizer/status — Tokenizer metadata inspection.
"""

from fastapi import APIRouter

from ai_engine.version import VERSION

router = APIRouter(prefix="/api/v1/tokenizer", tags=["Tokenizer"])


@router.get("/status", summary="Tokenizer metadata")
async def tokenizer_status():
    """
    Returns tokenizer capabilities and coverage info.
    """
    # Assuming Qwen2.5-1.5B-Instruct tokenizer vocabulary size
    vocabulary_size = 151936 
    
    return {
        "tokenizer_version": VERSION.tokenizer_version,
        "vocabulary_size": vocabulary_size,
        "languages": ["English", "Hindi", "Tamil", "Telugu", "Chinese", "Multilingual"],
        "coverage_report_version": "v1.0.0"
    }
