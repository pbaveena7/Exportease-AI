import React, { useEffect, useRef } from 'react';
import { Terminal, CheckCircle2, AlertCircle, Loader2, Link as LinkIcon, Cpu } from 'lucide-react';
import { WSAgentEvent, AgentName } from '@/types';
import { Card, Badge, Button } from '@/components/ui';

export const AgentOutput: React.FC<{ output?: string }> = ({ output }) => {
  if (!output) return null;
  return (
    <div className="mt-2 text-secondary font-mono text-sm leading-relaxed whitespace-pre-wrap border-l-2 border-medium pl-3">
      {output}
    </div>
  );
};

export const AgentSource: React.FC<{ sources?: string[] }> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {sources.map((src, i) => (
        <a key={i} href="#" className="inline-flex items-center gap-1 px-2 py-1 bg-surface-hover hover:bg-surface-active text-secondary text-xs rounded border border-medium transition-colors">
          <LinkIcon size={10} className="text-brand-400" />
          {src}
        </a>
      ))}
    </div>
  );
};

export const AgentError: React.FC<{ warnings?: string[], isError?: boolean }> = ({ warnings, isError }) => {
  if (!warnings || warnings.length === 0) return null;
  return (
    <div className={`mt-3 p-3 rounded-lg border text-sm ${isError ? 'bg-red-950/30 border-red-900/50 text-red-300' : 'bg-amber-950/30 border-amber-900/50 text-amber-300'}`}>
      <div className="flex items-center gap-2 mb-1 font-bold">
        <AlertCircle size={14} />
        {isError ? 'Agent Failure' : 'Review Required'}
      </div>
      <ul className="list-disc pl-5 space-y-1">
        {warnings.map((w, i) => <li key={i}>{w}</li>)}
      </ul>
    </div>
  );
};

export const AgentTraceItem: React.FC<{ event: WSAgentEvent }> = React.memo(({ event }) => {
  const isCompleted = event.status === 'COMPLETED';
  const isFailed = event.status === 'FAILED';
  const isReview = event.status === 'REVIEW_REQUIRED';
  
  return (
    <div className="flex gap-4 p-4 hover:bg-surface-elevated/30 transition-colors border-b border-subtle last:border-0">
      <div className="pt-1">
        {event.status === 'PROCESSING' ? (
          <Loader2 size={18} className="text-brand-400 animate-spin" />
        ) : isCompleted ? (
          <CheckCircle2 size={18} className="text-emerald-400" />
        ) : isFailed ? (
          <AlertCircle size={18} className="text-red-400" />
        ) : isReview ? (
          <AlertCircle size={18} className="text-amber-400" />
        ) : (
          <div className="w-4 h-4 rounded-full border-2 border-slate-600" />
        )}
      </div>
      
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3 mb-1">
          <span className="font-bold text-primary flex items-center gap-1.5">
            <Cpu size={14} className="text-purple-400" />
            {event.agent}
          </span>
          <span className="text-[10px] text-muted font-mono">
            {new Date(event.timestamp).toLocaleTimeString()}
          </span>
          {event.execution_time_ms && (
            <span className="text-[10px] text-muted bg-surface-hover px-1.5 py-0.5 rounded font-mono">
              {event.execution_time_ms}ms
            </span>
          )}
          {event.confidence && (
            <Badge variant={event.confidence > 0.8 ? 'success' : 'warning'} size="sm">
              Conf: {Math.round(event.confidence * 100)}%
            </Badge>
          )}
        </div>
        
        <AgentOutput output={event.partial_output} />
        <AgentSource sources={event.sources} />
        <AgentError warnings={event.warnings} isError={isFailed} />
      </div>
    </div>
  );
});

export const AgentProgress: React.FC<{ events: WSAgentEvent[] }> = ({ events }) => {
  const agentOrder: AgentName[] = [
    'Product Agent', 
    'HS Classification Agent', 
    'Compliance Agent', 
    'Document Agent', 
    'Market Agent', 
    'Risk Agent', 
    'Export Planner Agent'
  ];

  return (
    <Card className="p-5 border-subtle bg-surface/80">
      <h3 className="text-sm font-bold text-primary mb-4 uppercase tracking-wider">Pipeline Sequence</h3>
      <div className="space-y-3">
        {agentOrder.map((agentName, idx) => {
          // Find the latest event for this agent
          const agentEvents = events.filter(e => e.agent === agentName);
          const latestEvent = agentEvents.length > 0 ? agentEvents[agentEvents.length - 1] : null;
          const status = latestEvent?.status || 'WAITING';
          
          return (
            <div key={idx} className="flex flex-col">
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  status === 'COMPLETED' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                  status === 'PROCESSING' ? 'bg-brand-500 animate-pulse' :
                  status === 'FAILED' ? 'bg-red-500' :
                  status === 'REVIEW_REQUIRED' ? 'bg-amber-500' :
                  'bg-surface-active'
                }`} />
                <span className={`text-xs font-medium ${status !== 'WAITING' ? 'text-primary' : 'text-muted'}`}>
                  {agentName}
                </span>
                {status !== 'WAITING' && (
                  <span className="text-[9px] uppercase tracking-wider ml-auto text-muted font-mono">
                    {status}
                  </span>
                )}
              </div>
              {idx < agentOrder.length - 1 && (
                <div className="w-[1px] h-4 bg-surface-hover ml-1 mt-1 mb-1" />
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export const AgentTrace: React.FC<{ events: WSAgentEvent[] }> = ({ events }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [events]);

  return (
    <div 
      ref={containerRef}
      className="bg-[#0D1117] border border-subtle rounded-xl overflow-y-auto h-[600px] shadow-2xl relative"
    >
      <div className="sticky top-0 bg-[#0D1117]/90 backdrop-blur-sm border-b border-subtle p-3 px-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-brand-400" />
          <span className="text-xs font-mono text-muted">export-ai-nexus ~ tail -f /var/log/multi-agent.log</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-surface-active" />
          <div className="w-3 h-3 rounded-full bg-surface-active" />
          <div className="w-3 h-3 rounded-full bg-surface-active" />
        </div>
      </div>
      
      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-muted gap-3">
          <Loader2 className="animate-spin text-slate-600" size={24} />
          <span className="text-sm font-mono">Waiting for orchestrator ignition...</span>
        </div>
      ) : (
        <div className="py-2">
          {events.map((evt, idx) => (
            <AgentTraceItem key={evt.id || idx} event={evt} />
          ))}
        </div>
      )}
    </div>
  );
};
