"""
ai_engine/model/config.py

Configuration for the Qwen2.5-1.5B-Instruct model infrastructure.
"""

from pydantic import BaseModel, Field
from typing import Optional

class ModelConfig(BaseModel):
    """
    Detailed ML-specific configuration parameters for the model.
    """
    model_name: str = Field(default="Qwen/Qwen2.5-1.5B-Instruct", description="Base model name or path.")
    model_version: str = Field(default="qwen2.5-1.5b-instruct")
    revision: str = Field(default="main", description="Git revision for Hugging Face hub.")
    
    device: str = Field(default="cuda", description="Device to load model on (cuda/cpu).")
    dtype: str = Field(default="float16", description="Compute dtype (float16, bfloat16, float32).")
    quantization: Optional[str] = Field(default="4bit", description="Quantization mode (4bit, 8bit, None).")
    
    max_input_tokens: int = Field(default=8192, description="Max input context length.")
    max_new_tokens: int = Field(default=512, description="Max generated tokens.")
    temperature: float = Field(default=0.1, description="Sampling temperature.")
    top_p: float = Field(default=0.9, description="Top-p (nucleus) sampling.")
    repetition_penalty: float = Field(default=1.1, description="Penalty for repetition.")
    
    adapter_path: Optional[str] = Field(default=None, description="Path to QLoRA adapter.")
    tokenizer_version: str = Field(default="qwen2.5-base", description="Tokenizer version matching the model.")

# Default instance (can be populated from env vars if needed)
default_model_config = ModelConfig()
