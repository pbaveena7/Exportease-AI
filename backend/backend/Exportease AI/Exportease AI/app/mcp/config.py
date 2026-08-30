# ============================================================
# ExportEase AI — MCP Configuration
# ============================================================
"""
MCP-specific configuration settings loaded from environment variables.
Extends the main app Settings via composition (no modification to config.py needed).
"""
from __future__ import annotations

from functools import lru_cache
from typing import Optional

from pydantic_settings import BaseSettings, SettingsConfigDict


class MCPSettings(BaseSettings):
    """MCP-specific settings. Loaded from the same .env file as the main app."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # ── Feature Toggle ────────────────────────────────────────
    MCP_ENABLED: bool = True
    MCP_MOCK_MODE: bool = True              # Use mock connectors (default: yes)

    # ── Tool Execution ────────────────────────────────────────
    MCP_DEFAULT_TIMEOUT_SEC: int = 30
    MCP_MAX_RETRIES: int = 2
    MCP_RETRY_BACKOFF_SEC: float = 1.0

    # ── Government API Keys (real mode) ──────────────────────
    DGFT_API_KEY: Optional[str]   = None
    DGFT_API_URL: str             = "https://dgft.gov.in/api"

    ICEGATE_API_KEY: Optional[str] = None
    ICEGATE_API_URL: str          = "https://icegate.gov.in/api"

    CBIC_API_KEY: Optional[str]   = None
    CBIC_API_URL: str             = "https://cbic.gov.in/api"

    RBI_API_KEY: Optional[str]    = None
    RBI_API_URL: str              = "https://rbi.org.in/api"

    APEDA_API_KEY: Optional[str]  = None
    APEDA_API_URL: str            = "https://apeda.gov.in/api"

    FSSAI_API_KEY: Optional[str]  = None
    FSSAI_API_URL: str            = "https://fssai.gov.in/api"

    # ── Business System API Keys ──────────────────────────────
    ERP_TYPE: str                 = "mock"   # "sap" | "oracle" | "dynamics" | "mock"
    ERP_API_URL: Optional[str]    = None
    ERP_API_KEY: Optional[str]    = None

    CRM_TYPE: str                 = "mock"   # "salesforce" | "zoho" | "mock"
    CRM_API_URL: Optional[str]    = None
    CRM_API_KEY: Optional[str]    = None

    STORAGE_TYPE: str             = "mock"   # "s3" | "gdrive" | "sharepoint" | "mock"
    STORAGE_API_KEY: Optional[str] = None

    COMMS_TYPE: str               = "mock"   # "gmail" | "outlook" | "slack" | "mock"
    COMMS_API_KEY: Optional[str]  = None

    # ── Observability ─────────────────────────────────────────
    MCP_AUDIT_LOG_ENABLED: bool  = True
    MCP_METRICS_ENABLED: bool    = True
    MCP_MAX_AUDIT_LOG_MEMORY: int = 1000     # max in-memory audit entries

    # ── Security ──────────────────────────────────────────────
    MCP_REQUIRE_AGENT_AUTH: bool = False     # set True in production
    MCP_RATE_LIMIT_PER_MIN: int  = 60


@lru_cache
def get_mcp_settings() -> MCPSettings:
    """Cached MCP settings singleton."""
    return MCPSettings()
