"""
ai_engine/model/inference.py

InferenceEngine — wraps both the real Qwen model and MockLLM
behind a single interface used by all 8 agents.

Both real and mock models produce identical output types.
"""

from __future__ import annotations

import json
import logging
from typing import Any, Dict, Optional, Union

from ai_engine.model.mock_model import MockLLM

logger = logging.getLogger(__name__)


class InferenceEngine:
    """
    Unified inference interface for the AI Engine.

    Wraps:
    - Real Qwen2.5-1.5B-Instruct model (GPU mode)
    - MockLLM (CPU_ONLY_MODE or when model unavailable)

    Agents call generate() or generate_structured() — they never
    need to know which model is running underneath.
    """

    def __init__(self, model, tokenizer=None):
        self._model = model
        self._tokenizer = tokenizer
        self._is_mock = isinstance(model, MockLLM)

        if self._is_mock:
            logger.info("InferenceEngine: using MockLLM")
        else:
            logger.info("InferenceEngine: using real Qwen2.5-1.5B-Instruct")

    @property
    def is_mock(self) -> bool:
        return self._is_mock

    def generate(
        self,
        prompt: str,
        max_new_tokens: int = 512,
        temperature: float = 0.1,
        **kwargs,
    ) -> str:
        """
        Generate a text response for the given prompt.

        Args:
            prompt: The full formatted prompt string.
            max_new_tokens: Maximum tokens to generate.
            temperature: Sampling temperature (lower = more deterministic).

        Returns:
            Generated text as a string.
        """
        if self._is_mock:
            return self._model.generate(prompt, max_new_tokens, temperature)

        return self._generate_real(prompt, max_new_tokens, temperature)

    def generate_structured(
        self,
        prompt: str,
        output_schema: Optional[Dict] = None,
        max_new_tokens: int = 512,
        temperature: float = 0.1,
    ) -> Dict[str, Any]:
        """
        Generate a structured (JSON dict) response.

        Args:
            prompt: Full formatted prompt with JSON output instruction.
            output_schema: Optional schema hint for the model.
            max_new_tokens: Maximum tokens to generate.
            temperature: Sampling temperature.

        Returns:
            Parsed dict. Falls back to {"raw": text} if JSON parsing fails.
        """
        if self._is_mock:
            return self._model.generate_structured(prompt, output_schema, max_new_tokens, temperature)

        text = self._generate_real(prompt, max_new_tokens, temperature)
        return self._parse_json(text)

    def _generate_real(
        self,
        prompt: str,
        max_new_tokens: int,
        temperature: float,
    ) -> str:
        """Call the real Qwen model."""
        try:
            import torch

            # Tokenize
            inputs = self._tokenizer(
                prompt,
                return_tensors="pt",
                truncation=True,
                max_length=2048,
            )
            if torch.cuda.is_available():
                inputs = {k: v.cuda() for k, v in inputs.items()}

            # Generate
            with torch.no_grad():
                outputs = self._model.generate(
                    **inputs,
                    max_new_tokens=max_new_tokens,
                    temperature=temperature,
                    do_sample=(temperature > 0.0),
                    pad_token_id=self._tokenizer.eos_token_id,
                )

            # Decode — only the new tokens
            input_len = inputs["input_ids"].shape[1]
            new_tokens = outputs[0][input_len:]
            return self._tokenizer.decode(new_tokens, skip_special_tokens=True)

        except Exception as e:
            logger.error(f"Real model generation failed: {e}")
            return json.dumps({"error": str(e), "confidence": 0.0})

    def _parse_json(self, text: str) -> Dict[str, Any]:
        """Extract JSON from model output, handling markdown code blocks."""
        # Try raw parse first
        try:
            return json.loads(text.strip())
        except json.JSONDecodeError:
            pass

        # Try extracting from markdown code block
        if "```json" in text:
            start = text.find("```json") + 7
            end = text.find("```", start)
            if end > start:
                try:
                    return json.loads(text[start:end].strip())
                except json.JSONDecodeError:
                    pass
        elif "```" in text:
            start = text.find("```") + 3
            end = text.find("```", start)
            if end > start:
                try:
                    return json.loads(text[start:end].strip())
                except json.JSONDecodeError:
                    pass

        # Fall back to raw text
        logger.warning("Could not parse model output as JSON. Returning raw text.")
        return {"raw_response": text, "confidence": 0.0, "parse_failed": True}
