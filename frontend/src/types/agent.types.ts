// ============================================================================
// SET 1: MULTI-AGENT SYSTEM & STREAMING CONTRACTS
// ============================================================================

export type AgentRoleType =
  | 'Master Orchestrator'
  | 'HS Tariff Classifier'
  | 'Sanctions & Policy Screener'
  | 'Trade Agreement Optimizer'
  | 'Customs Document Synthesizer'
  | 'Risk & Landed Cost Agent';

export interface AgentNodeState {
  id: string;
  name: string;
  role: AgentRoleType;
  avatar: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  current_action?: string;
  latency_ms?: number;
  tokens_processed?: number;
  model: string;
}

export interface WSAgentEvent {
  event_id: string;
  project_id: string;
  timestamp: string;
  agent: {
    id: string;
    name: string;
    role: AgentRoleType;
  };
  type:
    | 'agent_start'
    | 'thought'
    | 'tool_call'
    | 'tool_result'
    | 'agent_delegation'
    | 'token_stream'
    | 'agent_complete'
    | 'pipeline_finished'
    | 'error';
  payload: {
    text?: string;
    tool_name?: string;
    tool_input?: Record<string, any>;
    tool_output?: Record<string, any>;
    confidence_score?: number;
    tokens_delta?: number;
    latency_ms?: number;
  };
}

export interface AgentTraceStep {
  id: string;
  timestamp: string;
  agent_id: string;
  agent_name: string;
  role: AgentRoleType;
  step_type: 'thought' | 'tool_call' | 'tool_result' | 'delegation' | 'final_output';
  content: string;
  tool_name?: string;
  tool_input?: Record<string, any>;
  tool_output?: Record<string, any>;
  tokens_used: number;
  latency_ms: number;
}
