"""
ai_engine/model/tokenizer.py

Tokenizer management for Qwen2.5-1.5B-Instruct.

Policy:
- Use Qwen's existing multilingual tokenizer.
- DO NOT train a tokenizer from scratch.
- Only extend vocabulary if coverage analysis shows gap > threshold.

Languages: English (en), Hindi (hi), Tamil (ta), Telugu (te).
"""

from __future__ import annotations

import logging
from dataclasses import dataclass, field
from typing import Dict, List, Optional

logger = logging.getLogger(__name__)

# Coverage threshold below which vocabulary extension is considered
COVERAGE_THRESHOLD = 0.90  # 90% — if any language is below, flag for review


@dataclass
class CoverageReport:
    """Results of tokenizer coverage analysis across languages."""
    language_coverage: Dict[str, float] = field(default_factory=dict)
    overall_coverage: float = 0.0
    extension_recommended: bool = False
    extension_needed_for: List[str] = field(default_factory=list)
    notes: str = ""

    def summary(self) -> str:
        lines = [f"Tokenizer Coverage Report:"]
        for lang, score in self.language_coverage.items():
            status = "✓" if score >= COVERAGE_THRESHOLD else "⚠ LOW"
            lines.append(f"  {lang}: {score:.1%} {status}")
        lines.append(f"  Overall: {self.overall_coverage:.1%}")
        if self.extension_recommended:
            lines.append(f"  ⚠ Extension recommended for: {self.extension_needed_for}")
        else:
            lines.append("  ✓ No vocabulary extension required.")
        return "\n".join(lines)


class TokenizerWrapper:
    """
    Wrapper around the Qwen2.5 tokenizer.

    Provides:
    - encode / decode helpers
    - coverage analysis across supported languages
    - vocabulary extension recommendations (not automatic)
    """

    def __init__(self, tokenizer=None):
        """
        Args:
            tokenizer: A loaded HuggingFace tokenizer instance.
                       None in CPU_ONLY_MODE (no tokenizer loaded).
        """
        self._tokenizer = tokenizer
        self._available = tokenizer is not None

    @property
    def is_available(self) -> bool:
        return self._available

    @property
    def vocab_size(self) -> Optional[int]:
        if not self._available:
            return None
        return self._tokenizer.vocab_size

    def encode(self, text: str, **kwargs) -> List[int]:
        if not self._available:
            raise RuntimeError("Tokenizer not loaded (CPU_ONLY_MODE=true).")
        return self._tokenizer.encode(text, **kwargs)

    def decode(self, token_ids: List[int], **kwargs) -> str:
        if not self._available:
            raise RuntimeError("Tokenizer not loaded (CPU_ONLY_MODE=true).")
        return self._tokenizer.decode(token_ids, **kwargs)

    def analyze_coverage(
        self,
        sample_texts: Dict[str, List[str]],
    ) -> CoverageReport:
        """
        Analyze tokenizer coverage for each language.

        Args:
            sample_texts: Dict of language_code -> list of sample texts.
                         e.g. {"en": [...], "hi": [...], "ta": [...], "te": [...]}

        Returns:
            CoverageReport with per-language coverage scores.

        Note: Coverage is measured as the fraction of characters/words
        that tokenize to non-UNK tokens (a simplified proxy).
        """
        if not self._available:
            logger.warning("Tokenizer not available — cannot perform coverage analysis.")
            return CoverageReport(
                notes="Tokenizer not loaded. Coverage analysis skipped (CPU_ONLY_MODE=true)."
            )

        language_coverage = {}

        for lang, texts in sample_texts.items():
            if not texts:
                continue
            coverage_scores = []
            for text in texts:
                try:
                    tokens = self._tokenizer.encode(text, add_special_tokens=False)
                    decoded = self._tokenizer.decode(tokens, skip_special_tokens=True)
                    # Simple coverage: ratio of decoded length to original length
                    coverage = min(1.0, len(decoded) / max(len(text), 1))
                    coverage_scores.append(coverage)
                except Exception:
                    coverage_scores.append(0.0)
            language_coverage[lang] = sum(coverage_scores) / len(coverage_scores)

        overall = sum(language_coverage.values()) / max(len(language_coverage), 1)
        low_coverage = [lang for lang, score in language_coverage.items() if score < COVERAGE_THRESHOLD]

        report = CoverageReport(
            language_coverage=language_coverage,
            overall_coverage=overall,
            extension_recommended=len(low_coverage) > 0,
            extension_needed_for=low_coverage,
            notes=(
                f"Analysis complete. Threshold: {COVERAGE_THRESHOLD:.0%}. "
                "Vocabulary extension is NOT automatic — requires explicit decision."
            ),
        )

        logger.info(report.summary())
        return report
