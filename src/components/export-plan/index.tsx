import React, { useState } from 'react';
import { ExportPlanPhase, PlanStatus } from '@/types';
import { Card, Badge, Button, CitationCard, Modal } from '@/components/ui';
import { CheckCircle2, Clock, AlertCircle, PlayCircle, ArrowRight, BookOpen } from 'lucide-react';

export const CompletionIndicator: React.FC<{ status: PlanStatus }> = ({ status }) => {
  switch (status) {
    case 'COMPLETED':
      return <div className="w-8 h-8 rounded-full bg-emerald-900/30 border-2 border-emerald-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.3)]"><CheckCircle2 size={16} className="text-emerald-500" /></div>;
    case 'IN_PROGRESS':
      return <div className="w-8 h-8 rounded-full bg-brand-900/30 border-2 border-brand-500 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.3)]"><PlayCircle size={16} className="text-brand-500" /></div>;
    case 'BLOCKED':
      return <div className="w-8 h-8 rounded-full bg-red-900/30 border-2 border-red-500 flex items-center justify-center shrink-0"><AlertCircle size={16} className="text-red-500" /></div>;
    case 'PENDING':
    default:
      return <div className="w-8 h-8 rounded-full bg-surface-hover border-2 border-slate-600 flex items-center justify-center shrink-0"><Clock size={16} className="text-muted" /></div>;
  }
};

export const NextActionCard: React.FC<{ action: string }> = ({ action }) => (
  <div className="bg-brand-950/40 border border-brand-500/30 rounded-xl p-4 flex items-start gap-3 mt-4 print:border-black print:text-black">
    <ArrowRight size={20} className="text-brand-400 mt-0.5 shrink-0 print:text-black" />
    <div>
      <h5 className="text-xs font-bold text-brand-300 uppercase tracking-widest mb-1 print:text-black">Next Action Required</h5>
      <p className="text-sm text-primary print:text-black font-semibold">{action}</p>
    </div>
  </div>
);

export const ExportPlanStep: React.FC<{ phase: ExportPlanPhase, isLast: boolean, stepNumber: number }> = ({ phase, isLast, stepNumber }) => {
  const [showSources, setShowSources] = useState(false);
  const isDone = phase.status === 'COMPLETED';
  const isActive = phase.status === 'IN_PROGRESS';

  return (
    <div className="relative flex gap-6 pb-12 print:pb-8 print:break-inside-avoid">
      {!isLast && (
        <div className={`absolute left-4 top-10 w-0.5 h-[calc(100%-24px)] ${isDone ? 'bg-emerald-500/50' : 'bg-surface-hover'} print:bg-gray-300`} />
      )}
      
      <CompletionIndicator status={phase.status} />
      
      <div className={`flex-1 ${!isDone && !isActive ? 'opacity-60 grayscale' : ''}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono text-muted print:text-gray-600">Phase {String.fromCharCode(64 + stepNumber)}</span>
            <h3 className="text-xl font-bold text-primary print:text-black">{phase.title}</h3>
          </div>
          <Badge variant={isDone ? 'success' : isActive ? 'info' : phase.status === 'BLOCKED' ? 'danger' : 'default'} className="w-fit print:border print:border-black print:text-black print:bg-transparent">
            {phase.status.replace('_', ' ')}
          </Badge>
        </div>
        
        <p className="text-secondary mb-4 print:text-gray-800">{phase.summary}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {phase.requirements.length > 0 && (
            <div className="bg-surface-elevated/50 border border-subtle rounded-lg p-4 print:border-gray-400">
              <h5 className="text-xs font-bold text-muted uppercase tracking-widest mb-2 print:text-gray-600">What is Done / Required</h5>
              <ul className="space-y-1">
                {phase.requirements.map((r, i) => (
                  <li key={i} className="text-sm text-secondary flex items-start gap-2 print:text-black">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0 print:text-black" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {phase.prerequisites.length > 0 && (
            <div className="bg-surface-elevated/50 border border-subtle rounded-lg p-4 print:border-gray-400">
              <h5 className="text-xs font-bold text-muted uppercase tracking-widest mb-2 print:text-gray-600">What is Missing / Prerequisites</h5>
              <ul className="space-y-1">
                {phase.prerequisites.map((p, i) => (
                  <li key={i} className="text-sm text-muted flex items-start gap-2 print:text-black">
                    <AlertCircle size={14} className="text-amber-500 mt-0.5 shrink-0 print:text-black" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        {(isActive || phase.status === 'BLOCKED') && phase.next_action && (
          <NextActionCard action={phase.next_action} />
        )}
        
        {phase.citations && phase.citations.length > 0 && (
          <div className="mt-4 print:hidden">
            <Button size="sm" variant="ghost" leftIcon={<BookOpen size={14} />} onClick={() => setShowSources(true)}>
              View AI Evidence ({phase.citations.length} sources)
            </Button>
          </div>
        )}
        
        {showSources && (
          <Modal isOpen={showSources} onClose={() => setShowSources(false)} title={`Sources: ${phase.title}`}>
            <div className="space-y-4">
              {phase.citations.map((cit, idx) => (
                <CitationCard key={idx} authority={cit.authority} reference={cit.reference} title={cit.title} excerpt={cit.excerpt} relevanceScore={phase.confidence} />
              ))}
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export const ExportPlanTimeline: React.FC<{ phases: ExportPlanPhase[] }> = ({ phases }) => {
  return (
    <div className="relative pt-6">
      {phases.map((phase, idx) => (
        <ExportPlanStep key={phase.id} phase={phase} isLast={idx === phases.length - 1} stepNumber={idx + 1} />
      ))}
    </div>
  );
};
