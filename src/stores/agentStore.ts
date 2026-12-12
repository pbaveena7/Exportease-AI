import { create } from 'zustand';
import { AgentTraceMessage } from '@/types';
// Note: Assuming WebSocket service handles real-time updates and pushes to this store

interface AgentState {
  // Real-time server state via WS
  traces: AgentTraceMessage[];
  activeAgents: Record<string, 'idle' | 'working' | 'error' | 'completed'>;
  isConnected: boolean;

  // UI State
  selectedTraceId: string | null;

  // Actions
  addTrace: (trace: AgentTraceMessage) => void;
  updateAgentStatus: (agentId: string, status: 'idle' | 'working' | 'error' | 'completed') => void;
  setConnectionStatus: (status: boolean) => void;
  setSelectedTrace: (id: string | null) => void;
  clear: () => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  traces: [],
  activeAgents: {},
  isConnected: false,
  selectedTraceId: null,

  addTrace: (trace) => set((state) => ({ traces: [...state.traces, trace] })),
  
  updateAgentStatus: (agentId, status) => set((state) => ({
    activeAgents: { ...state.activeAgents, [agentId]: status }
  })),

  setConnectionStatus: (status) => set({ isConnected: status }),
  
  setSelectedTrace: (id) => set({ selectedTraceId: id }),

  clear: () => set({ traces: [], activeAgents: {}, isConnected: false, selectedTraceId: null }),
}));
