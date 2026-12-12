import React from 'react';
import { StatusIndicator, StatusType } from './StatusIndicator';
import { cn } from '@/utils/cn';

export interface AgentStatusProps {
  name: string;
  role: string;
  avatar?: string;
  status: StatusType;
  model?: string;
  latencyMs?: number;
  tokensProcessed?: number;
  currentAction?: string;
  className?: string;
}

export const AgentStatus: React.FC<AgentStatusProps> = ({
  name,
  role,
  avatar = '🤖',
  status,
  model = 'Gemini 1.5 Pro',
  latencyMs,
  tokensProcessed,
  currentAction,
  className,
}) => {
  return (
    <div
      className={cn(
        'p-4 rounded-xl border border-medium bg-surface-elevated/80 backdrop-blur-md transition-all',
        status === 'running' && 'border-agentPurple/50 shadow-lg shadow-agentPurple/10',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-hover border border-medium flex items-center justify-center text-lg shadow-inner">
            {avatar}
          </div>
          <div>
            <h5 className="font-bold text-sm text-primary leading-tight">{name}</h5>
            <p className="text-[11px] font-medium text-brand-400">{role}</p>
          </div>
        </div>
        <StatusIndicator
          status={status}
          label={status.toUpperCase()}
        />
      </div>

      {currentAction && (
        <div className="p-2.5 rounded-lg bg-surface/60 border border-subtle text-xs text-secondary font-mono mb-2.5">
          <span className="text-purple-400 mr-1.5">▶</span>
          {currentAction}
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-muted pt-2 border-t border-subtle">
        <span>Model: <strong className="text-primary">{model}</strong></span>
        <div className="flex items-center gap-3 font-mono">
          {latencyMs !== undefined && <span>{latencyMs}ms</span>}
          {tokensProcessed !== undefined && <span>{tokensProcessed.toLocaleString()} tok</span>}
        </div>
      </div>
    </div>
  );
};
