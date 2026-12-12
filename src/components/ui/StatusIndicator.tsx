import React from 'react';
import { cn } from '@/utils/cn';

export type StatusType = 'online' | 'running' | 'verified' | 'warning' | 'critical' | 'offline';

export interface StatusIndicatorProps {
  status: StatusType;
  label?: string;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  label,
  className,
}) => {
  const statusConfig = {
    online: { bg: 'bg-emerald-500', glow: 'shadow-emerald-500/50', ping: true },
    running: { bg: 'bg-agentPurple', glow: 'shadow-agentPurple/50', ping: true },
    verified: { bg: 'bg-brand-400', glow: 'shadow-brand-400/50', ping: false },
    warning: { bg: 'bg-amber-400', glow: 'shadow-amber-400/50', ping: false },
    critical: { bg: 'bg-rose-500', glow: 'shadow-rose-500/50', ping: true },
    offline: { bg: 'bg-slate-600', glow: '', ping: false },
  };

  const current = statusConfig[status];

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative flex h-2 w-2">
        {current.ping && (
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              current.bg
            )}
          />
        )}
        <span
          className={cn(
            'relative inline-flex rounded-full h-2 w-2 shadow-sm',
            current.bg,
            current.glow
          )}
        />
      </span>
      {label && <span className="text-xs font-medium text-secondary">{label}</span>}
    </div>
  );
};
