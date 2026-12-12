import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ConfidenceBadgeProps {
  score: number; // 0 to 100
  label?: string;
  className?: string;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  score,
  label = 'AI Confidence',
  className,
}) => {
  const isHigh = score >= 90;
  const isMed = score >= 70 && score < 90;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border',
        isHigh && 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        isMed && 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        !isHigh && !isMed && 'bg-rose-500/10 text-rose-400 border-rose-500/30',
        className
      )}
    >
      <Sparkles size={13} className="shrink-0" />
      <span className="text-secondary font-medium">{label}:</span>
      <span className="font-mono font-bold">{score.toFixed(1)}%</span>
    </span>
  );
};
