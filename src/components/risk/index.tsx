import React from 'react';
import { RiskProfile, RiskFactor, RiskCategoryName } from '@/types';
import { Card, CitationCard, Badge } from '@/components/ui';
import { AlertTriangle, ShieldAlert, AlertCircle, CheckCircle2, ChevronRight, Activity, ArrowRightCircle } from 'lucide-react';

export const RiskScore: React.FC<{ profile: RiskProfile }> = ({ profile }) => {
  const isRed = profile.overall_level === 'RED';
  const isAmber = profile.overall_level === 'AMBER';
  const isGreen = profile.overall_level === 'GREEN';

  return (
    <Card className={`p-8 border bg-surface-elevated/40 relative overflow-hidden ${
      isRed ? 'border-red-500/30' : isAmber ? 'border-amber-500/30' : 'border-emerald-500/30'
    }`}>
      <div className={`absolute top-0 right-0 p-32 blur-[100px] rounded-full pointer-events-none ${
        isRed ? 'bg-red-500/10' : isAmber ? 'bg-amber-500/10' : 'bg-emerald-500/10'
      }`} />
      
      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-800" />
              <circle 
                cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" 
                strokeDasharray="351.858" 
                strokeDashoffset={351.858 - (351.858 * profile.overall_score) / 100}
                className={isRed ? 'text-red-500' : isAmber ? 'text-amber-500' : 'text-emerald-500'} 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-primary">{profile.overall_score}</span>
              <span className="text-[10px] text-muted font-mono uppercase">Score</span>
            </div>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
            {isRed && <AlertTriangle size={24} className="text-red-500" />}
            {isAmber && <AlertCircle size={24} className="text-amber-500" />}
            {isGreen && <CheckCircle2 size={24} className="text-emerald-500" />}
            <h2 className="text-2xl font-bold text-primary">
              {isRed ? 'HIGH RISK' : isAmber ? 'MODERATE RISK' : 'LOW RISK'}
            </h2>
          </div>
          <p className="text-muted max-w-lg">
            This project has an overall risk score of {profile.overall_score}/100. 
            {isRed ? ' Immediate mitigation strategies are strongly recommended before proceeding.' : 
             isAmber ? ' Review the identified risk factors and apply mitigations where possible.' : 
             ' No critical blockers identified. Standard diligence still applies.'}
          </p>
        </div>
      </div>
    </Card>
  );
};

export const MitigationPanel: React.FC<{ action: string }> = ({ action }) => (
  <div className="mt-4 p-4 bg-surface-elevated border border-medium rounded-lg flex items-start gap-3">
    <ArrowRightCircle size={18} className="text-brand-400 shrink-0 mt-0.5" />
    <div>
      <h5 className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Recommended Action</h5>
      <p className="text-sm text-secondary">{action}</p>
    </div>
  </div>
);

export const RiskFactorList: React.FC<{ factor: RiskFactor }> = ({ factor }) => (
  <div className="border-b border-subtle last:border-0 pb-6 mb-6 last:mb-0 last:pb-0">
    <h4 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
      <AlertTriangle size={16} className="text-rose-400" />
      {factor.risk}
    </h4>
    <p className="text-sm text-muted mb-3">{factor.why}</p>
    
    <div className="pl-4 border-l-2 border-medium mb-4">
      <p className="text-xs text-muted font-bold uppercase tracking-wider mb-1">Evidence</p>
      <p className="text-sm text-secondary">{factor.evidence}</p>
    </div>

    <MitigationPanel action={factor.recommended_action} />
    
    {factor.citations && factor.citations.length > 0 && (
      <div className="mt-4 space-y-2">
        <h5 className="text-xs font-bold text-muted uppercase tracking-wider">Citations</h5>
        {factor.citations.map((cit, idx) => (
          <CitationCard key={idx} authority={cit.authority} reference={cit.reference} title={cit.title} excerpt={cit.excerpt} relevanceScore={0.9} />
        ))}
      </div>
    )}
  </div>
);

export const RiskCategoryCard: React.FC<{ category: RiskCategoryName, score: number, level: string, factors: RiskFactor[] }> = ({ category, score, level, factors }) => {
  const isRed = level === 'RED';
  const isAmber = level === 'AMBER';
  
  return (
    <Card className="p-6 border-subtle bg-surface-elevated/40">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-subtle">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isRed ? 'bg-red-900/30 text-red-400' : isAmber ? 'bg-amber-900/30 text-amber-400' : 'bg-emerald-900/30 text-emerald-400'}`}>
            <Activity size={20} />
          </div>
          <h3 className="text-xl font-bold text-primary">{category}</h3>
        </div>
        <div className="text-right">
          <Badge variant={isRed ? 'danger' : isAmber ? 'warning' : 'success'}>
            {level} ({score}/100)
          </Badge>
        </div>
      </div>
      
      {factors.length === 0 ? (
        <div className="text-sm text-muted italic py-4">No significant risks identified in this category.</div>
      ) : (
        <div className="space-y-6">
          {factors.map(f => <RiskFactorList key={f.id} factor={f} />)}
        </div>
      )}
    </Card>
  );
};
