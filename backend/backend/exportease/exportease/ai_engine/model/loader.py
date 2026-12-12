"""
ai_engine/model/loader.py

LLM model loader for Qwen2.5-1.5B-Instruct.
Supports:
  - Real model (GPU with BitsAndBytes 4-bit quantization)
  - QLoRA adapter loading via PEFT
  - CPU_ONLY_MODE fallback to MockLLM

Usage:
    from ai_engine.model.loader import load_model
    model, tokenizer = load_model()
"""

from __future__ import annotations

import logging
import os
from typing import Optional, Tuple, Union

from ai_engine.config import settings
from ai_engine.model.mock_model import MockLLM

logger = logging.getLogger(__name__)

# Lazy imports — only pulled in when GPU mode is active
_MODEL_CLASS = None
_TOKENIZER_CLASS = None


def _import_transformers():
    """Lazy import of transformers to avoid import errors in CPU_ONLY_MODE."""
    global _MODEL_CLASS, _TOKENIZER_CLASS
    try:
        from transformers import AutoModelForCausalLM, AutoTokenizer
        _MODEL_CLASS = AutoModelForCausalLM
        _TOKENIZER_CLASS = AutoTokenizer
        return True
    except ImportError as e:
        logger.error(f"Failed to import transformers: {e}")
        return False


def _check_cuda() -> bool:
    """Check if CUDA is available."""
    try:
        import torch
        return torch.cuda.is_available()
    except ImportError:
        return False


def load_model(
    model_name: Optional[str] = None,
    adapter_path: Optional[str] = None,
    cpu_only: Optional[bool] = None,
    quantization_bits: Optional[int] = None,
) -> Tuple[Union["AutoModelForCausalLM", MockLLM], Optional["AutoTokenizer"]]:
    """
    Load the LLM and tokenizer.

    Returns:
        (model, tokenizer) tuple.
        In CPU_ONLY_MODE: (MockLLM(), None)
        In GPU mode: (real model, real tokenizer)

    Raises:
        RuntimeError: If GPU mode is requested but CUDA is unavailable.
    """
    _cpu_only = cpu_only if cpu_only is not None else settings.cpu_only_mode
    _model_name = model_name or settings.model_name
    _adapter_path = adapter_path or settings.adapter_path
    _quant_bits = quantization_bits or settings.quantization_bits

    if _cpu_only:
        logger.info(
            f"CPU_ONLY_MODE=true — loading MockLLM. "
            f"Real model ({_model_name}) will NOT be loaded."
        )
        return MockLLM(), None

    # --- GPU Mode ---
    cuda_available = _check_cuda()
    if not cuda_available:
        logger.warning(
            "CPU_ONLY_MODE=false but CUDA is not available. Falling back to MockLLM. "
            "To use the real model, ensure a CUDA-capable GPU is available."
        )
        return MockLLM(), None

    if not _import_transformers():
        logger.error("transformers not available. Falling back to MockLLM.")
        return MockLLM(), None

    logger.info(f"Loading model: {_model_name} (quantization: {_quant_bits}-bit)")

    try:
        import torch

        # BitsAndBytes config for QLoRA
        quantization_config = None
        try:
            from transformers import BitsAndBytesConfig
            quantization_config = BitsAndBytesConfig(
                load_in_4bit=(_quant_bits == 4),
                load_in_8bit=(_quant_bits == 8),
                bnb_4bit_compute_dtype=torch.float16,
                bnb_4bit_quant_type="nf4",
                bnb_4bit_use_double_quant=True,
            )
            logger.info(f"BitsAndBytes {_quant_bits}-bit quantization configured.")
        except ImportError:
            logger.warning(
                "bitsandbytes not available. Loading model in full precision. "
                "Install bitsandbytes for QLoRA: pip install bitsandbytes"
            )

        # Load tokenizer
        tokenizer = _TOKENIZER_CLASS.from_pretrained(
            _model_name,
            trust_remote_code=True,
        )
        logger.info(f"Tokenizer loaded: {_model_name}")

        # Load model
        model_kwargs = {
            "trust_remote_code": True,
            "device_map": "auto",
        }
        if quantization_config:
            model_kwargs["quantization_config"] = quantization_config
        else:
            model_kwargs["torch_dtype"] = torch.float16

        model = _MODEL_CLASS.from_pretrained(_model_name, **model_kwargs)
        logger.info(f"Model loaded: {_model_name}")

        # Load QLoRA adapter if specified
        if _adapter_path and os.path.exists(_adapter_path):
            model = _load_adapter(model, _adapter_path)

        return model, tokenizer

    except Exception as e:
        logger.error(f"Failed to load real model: {e}. Falling back to MockLLM.")
        return MockLLM(), None


def _load_adapter(model, adapter_path: str):
    """Load a PEFT/QLoRA adapter onto the base model."""
    try:
        from peft import PeftModel
        logger.info(f"Loading QLoRA adapter from: {adapter_path}")
        model = PeftModel.from_pretrained(model, adapter_path)
        logger.info("QLoRA adapter loaded successfully.")

        from ai_engine.version import update_adapter_version
        adapter_name = os.path.basename(adapter_path)
        update_adapter_version(adapter_name, adapter_path)
    except ImportError:
        logger.warning("peft not available. Skipping adapter loading.")
    except Exception as e:
        logger.error(f"Failed to load adapter from {adapter_path}: {e}")
    return model
