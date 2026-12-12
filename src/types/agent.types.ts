export type AgentName = 
  | 'Product Agent' 
  | 'HS Classification Agent' 
  | 'Compliance Agent' 
  | 'Document Agent' 
  | 'Market Agent' 
  | 'Risk Agent' 
  | 'Export Planner Agent';

export type AgentStatus = 'WAITING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REVIEW_REQUIRED';

export interface WSAgentEvent {
  id: string; // Unique event ID for deduplication
  agent: AgentName;
  status: AgentStatus;
  partial_output?: string;
  confidence?: number;
  execution_time_ms?: number;
  timestamp: string;
  sources?: string[];
  warnings?: string[];
}

export interface AgentTraceMessage {
  id: string;
  agent_name: string;
  timestamp: string;
  message: string;
  tool_calls?: { tool: string; args: Record<string, any>; result: any }[];
  status: 'info' | 'success' | 'warning' | 'error';
}
