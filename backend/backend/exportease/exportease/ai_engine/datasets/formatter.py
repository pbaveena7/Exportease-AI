"""
ai_engine/datasets/formatter.py

Formats canonical dataset records into Hugging Face standard conversation formats.
"""

from typing import Dict, Any, List
from ai_engine.datasets.schema import CanonicalTrainingRecord

class DatasetFormatter:
    """Formats canonical records into instruction-tuning chat templates."""
    
    @staticmethod
    def to_chat_format(record: CanonicalTrainingRecord) -> Dict[str, List[Dict[str, str]]]:
        """
        Converts the canonical input/output structure into the conversational format
        expected by Qwen2.5/ChatML (e.g., {"messages": [{"role": "user", "content": ...}]})
        """
        messages = []
        
        # System prompt if instruction exists
        if record.instruction:
            messages.append({"role": "system", "content": record.instruction})
            
        # User prompt
        messages.append({"role": "user", "content": record.input})
        
        # Assistant response
        messages.append({"role": "assistant", "content": record.output})
        
        return {"messages": messages}
