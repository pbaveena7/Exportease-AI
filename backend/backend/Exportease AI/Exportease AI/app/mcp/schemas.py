# ============================================================
# ExportEase AI — MCP Pydantic Schemas
# ============================================================
"""
Shared schema definitions for MCP tool registration, execution,
and result structures. All server connectors use these schemas.
"""
from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field


# ── Enumerations ──────────────────────────────────────────────────────────────

class MCPServerStatus(str, Enum):
    CONNECTED   = "connected"
    DISCONNECTED = "disconnected"
    DEGRADED    = "degraded"
    MOCK        = "mock"


class MCPAuthType(str, Enum):
    NONE        = "none"
    API_KEY     = "api_key"
    OAUTH2      = "oauth2"
    BASIC       = "basic"
    BEARER      = "bearer"


class ToolExecutionStatus(str, Enum):
    SUCCESS  = "success"
    FAILED   = "failed"
    TIMEOUT  = "timeout"
    FALLBACK = "fallback"
    SKIPPED  = "skipped"


class ToolCategory(str, Enum):
    GOVERNMENT   = "government"
    TRADE        = "trade"
    COMPLIANCE   = "compliance"
    LOGISTICS    = "logistics"
    FINANCE      = "finance"
    ERP          = "erp"
    CRM          = "crm"
    STORAGE      = "storage"
    COMMUNICATION = "communication"
    ANALYTICS    = "analytics"


# ── Tool Parameter Schema ─────────────────────────────────────────────────────

class ToolParameter(BaseModel):
    name:        str
    type:        str                         # "string", "integer", "boolean", "object"
    description: str
    required:    bool  = True
    default:     Any   = None
    enum_values: Optional[List[str]] = None

    class Config:
        json_schema_extra = {
            "example": {
                "name": "query",
                "type": "string",
                "description": "Search query for export policies",
                "required": True,
            }
        }


# ── MCP Tool Schema ───────────────────────────────────────────────────────────

class MCPToolSchema(BaseModel):
    name:           str
    description:    str
    server:         str                       # server identifier
    category:       ToolCategory
    parameters:     List[ToolParameter]       = Field(default_factory=list)
    authentication: MCPAuthType               = MCPAuthType.NONE
    permissions:    List[str]                 = Field(default_factory=list)
    agent_access:   List[str]                 = Field(default_factory=list)
    is_mock:        bool                      = True
    version:        str                       = "1.0.0"
    tags:           List[str]                 = Field(default_factory=list)

    def to_registry_entry(self) -> Dict[str, Any]:
        return {
            "name":           self.name,
            "description":    self.description,
            "server":         self.server,
            "parameters":     [p.model_dump() for p in self.parameters],
            "authentication": self.authentication.value,
            "permissions":    self.permissions,
            "agent_access":   self.agent_access,
        }


# ── MCP Server Schema ─────────────────────────────────────────────────────────

class MCPServerSchema(BaseModel):
    id:               str
    name:             str
    display_name:     str
    provider:         str
    description:      str
    url:              Optional[str]      = None
    status:           MCPServerStatus    = MCPServerStatus.MOCK
    authentication:   MCPAuthType        = MCPAuthType.NONE
    category:         ToolCategory
    tools_count:      int                = 0
    last_health_check: Optional[datetime] = None
    is_mock:          bool               = True
    tags:             List[str]          = Field(default_factory=list)


# ── Tool Execution Request / Result ───────────────────────────────────────────

class ToolExecutionRequest(BaseModel):
    tool:       str                    # e.g. "dgft.search_export_policy"
    params:     Dict[str, Any]         = Field(default_factory=dict)
    agent:      Optional[str]          = None
    user_id:    Optional[str]          = None
    project_id: Optional[str]          = None
    timeout:    int                    = 30   # seconds


class ToolResult(BaseModel):
    tool:           str
    server:         str
    status:         ToolExecutionStatus
    data:           Any                = None
    error:          Optional[str]      = None
    is_mock:        bool               = True
    is_fallback:    bool               = False
    fallback_source: Optional[str]     = None
    execution_time_ms: float           = 0.0
    timestamp:      datetime           = Field(default_factory=datetime.utcnow)
    citation:       Optional[str]      = None   # official source reference
    confidence:     float              = 1.0


# ── Audit Event ───────────────────────────────────────────────────────────────

class MCPAuditEvent(BaseModel):
    user_id:        Optional[str]
    agent_name:     Optional[str]
    tool_name:      str
    server_name:    str
    timestamp:      datetime           = Field(default_factory=datetime.utcnow)
    input_params:   Dict[str, Any]     = Field(default_factory=dict)
    output_summary: Optional[str]      = None
    status:         ToolExecutionStatus
    execution_time_ms: float           = 0.0
    error_message:  Optional[str]      = None


# ── Permission Schema ─────────────────────────────────────────────────────────

class AgentPermissionSchema(BaseModel):
    agent:         str
    allowed_tools: List[str]           = Field(default_factory=list)
    denied_tools:  List[str]           = Field(default_factory=list)
    max_calls_per_minute: int          = 30
    description:   Optional[str]       = None


# ── Health Check ──────────────────────────────────────────────────────────────

class MCPHealthStatus(BaseModel):
    server_id:   str
    server_name: str
    status:      MCPServerStatus
    latency_ms:  Optional[float]  = None
    tools_count: int              = 0
    last_checked: datetime        = Field(default_factory=datetime.utcnow)
    error:       Optional[str]    = None
