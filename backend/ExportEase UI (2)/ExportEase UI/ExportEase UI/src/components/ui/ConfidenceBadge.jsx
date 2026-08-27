import React from 'react';
import { ShieldCheck, AlertCircle, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function ConfidenceBadge({
  score,
  size = 'sm',
  showLabel = true,
  className,
}) {
  const numericScore = typeof score === 'number' ? score : parseInt(score, 10) || 0;

  let colorClasses = 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50';
  let Icon = ShieldCheck;

  if (numericScore >= 90) {
    colorClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200';
    Icon = ShieldCheck;
  } else if (numericScore >= 70) {
    colorClasses = 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50';
    Icon = ShieldCheck;
  } else if (numericScore >= 50) {
    colorClasses = 'bg-amber-50 text-amber-800 border-amber-200';
    Icon = AlertTriangle;
  } else {
    colorClasses = 'bg-red-50 text-red-700 border-red-200';
    Icon = AlertCircle;
  }

  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 rounded gap-1 font-semibold',
    sm: 'text-xs px-2 py-0.5 rounded-md gap-1.5 font-semibold',
    md: 'text-xs px-2.5 py-1 rounded-lg gap-1.5 font-bold',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center border select-none leading-none tabular-nums font-mono',
        colorClasses,
        sizeClasses[size],
        className
      )}
    >
      <Icon size={size === 'xs' ? 11 : 13} className="shrink-0" />
      <span>{numericScore}%</span>
      {showLabel && <span className="font-sans font-medium text-[10px] opacity-80">Confidence</span>}
    </span>
  );
}
