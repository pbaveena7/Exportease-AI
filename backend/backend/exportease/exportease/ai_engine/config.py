"""
ai_engine/config.py

Centralised environment-based configuration for the AI Engine.
All settings are loaded from environment variables with safe defaults.

Usage:
    from ai_engine.config import settings
    print(settings.ai_service_port)
"""

from __future__ import annotations

import os
from functools import lru_cache
from typing import List, Optional

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    AI Engine configuration.
    Loaded from environment variables (case-insensitive).
    Dotenv file: .env (if present).
    """

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # -----------------------------------------------------------------------
    # Service
    # -----------------------------------------------------------------------
    ai_service_port: int = Field(default=8001, description="Port the AI Engine listens on.")
    ai_service_host: str = Field(default="0.0.0.0", description="Bind address.")

    # -----------------------------------------------------------------------
    # External Service URLs
    # -----------------------------------------------------------------------
    knowledge_service_url: str = Field(
        default="http://localhost:8100",
        description="System 2 (Knowledge/RAG) base URL. NEVER hard-code an IP.",
    )
    knowledge_api_key: str = Field(
        default="changeme-replace-in-production",
        description="X-API-Key for System 2 access.",
    )
    backend_service_url: str = Field(
        default="http://localhost:8000",
        description="System 3 (Backend) base URL.",
    )

    # -----------------------------------------------------------------------
    # Contracts
    # -----------------------------------------------------------------------
    exportease_contracts_path: str = Field(
        default="contracts",
        description="Local path to the shared contracts directory.",
    )
    exportease_contracts_git_url: Optional[str] = Field(
        default=None,
        description="Git URL for the shared contracts repo (optional).",
    )

    # -----------------------------------------------------------------------
    # Service Mode
    # -----------------------------------------------------------------------
    real_services: bool = Field(
        default=False,
        description="If true, use real HTTP clients to System 2 and System 3.",
    )
    mock_services: bool = Field(
        default=True,
        description="If true, use typed mock clients when real services unavailable.",
    )

    # -----------------------------------------------------------------------
    # Model
    # -----------------------------------------------------------------------
    cpu_only_mode: bool = Field(
        default=True,
        description="If true, skip loading the real LLM. Use MockLLM for development.",
    )
    model_name: str = Field(
        default="Qwen/Qwen2.5-1.5B-Instruct",
        description="HuggingFace model identifier for the base LLM.",
    )
    adapter_path: Optional[str] = Field(
        default=None,
        description="Path to a QLoRA adapter directory. None = no adapter loaded.",
    )
    quantization_bits: int = Field(
        default=4,
        description="Quantization bits for BitsAndBytes (4 or 8). Only used when CPU_ONLY_MODE=false.",
    )
    hf_home: Optional[str] = Field(
        default=None,
        description="HuggingFace cache directory override.",
    )
    max_new_tokens: int = Field(default=512, description="Max tokens for LLM generation.")
    temperature: float = Field(default=0.1, description="LLM temperature for inference.")

    # -----------------------------------------------------------------------
    # Logging
    # -----------------------------------------------------------------------
    log_level: str = Field(default="INFO", description="Logging level.")
    log_format: str = Field(default="json", description="Log format: json or text.")

    # -----------------------------------------------------------------------
    # Security
    # -----------------------------------------------------------------------
    service_secret_key: str = Field(
        default="dev-secret-change-in-production",
        description="Internal service-to-service auth key.",
    )

    # -----------------------------------------------------------------------
    # CORS
    # -----------------------------------------------------------------------
    allowed_origins_raw: str = Field(
        default="http://localhost:3000,http://localhost:8000",
        alias="ALLOWED_ORIGINS",
        description="Comma-separated list of allowed CORS origins.",
    )

    @field_validator("quantization_bits")
    @classmethod
    def validate_quantization(cls, v: int) -> int:
        if v not in (4, 8):
            raise ValueError("QUANTIZATION_BITS must be 4 or 8")
        return v

    @property
    def allowed_origins(self) -> List[str]:
        """Parse ALLOWED_ORIGINS from comma-separated string."""
        return [o.strip() for o in self.allowed_origins_raw.split(",") if o.strip()]

    @property
    def use_real_knowledge_client(self) -> bool:
        """True if we should try to use the real Knowledge service."""
        return self.real_services

    @property
    def use_real_backend_client(self) -> bool:
        """True if we should try to use the real Backend service."""
        return self.real_services

    @property
    def contracts_dir(self) -> str:
        """Resolved contracts directory path."""
        path = self.exportease_contracts_path or "contracts"
        return os.path.abspath(path)


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """
    Return cached Settings instance.
    Use this throughout the application:
        from ai_engine.config import get_settings
        settings = get_settings()
    """
    return Settings()


# Convenience singleton
settings = get_settings()
