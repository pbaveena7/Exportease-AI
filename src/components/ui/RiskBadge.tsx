import React from 'react';
import { AlertTriangle, ShieldCheck, AlertCircle, Flame } from 'lucide-react';
import { cn } from '@/utils/cn';

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface RiskBadgeProps {
  level: RiskLevel;
  score?: number;
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  level,
  score,
  className,
}) => {
  const configs = {
    Low: {
      icon: <ShieldCheck size={13} />,
      styles: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    },
    Medium: {
      icon: <AlertTriangle size={13} />,
      styles: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    },
    High: {
      icon: <AlertCircle size={13} />,
      styles: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    },
    Critical: {
      icon: <Flame size={13} />,
      styles: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    },
  };

  const current = configs[level];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border uppercase tracking-wider',
        current.styles,
        className
      )}
    >
      {current.icon}
      <span>{level} Risk</span>
      {score !== undefined && <span className="font-mono text-[11px]">({score}/100)</span>}
    </span>
  );
};
