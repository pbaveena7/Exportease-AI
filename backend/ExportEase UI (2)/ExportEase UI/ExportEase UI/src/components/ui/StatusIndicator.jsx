import React from 'react';
import { cn } from '../../lib/cn';

const statusConfig = {
  live: {
    dot: 'bg-[#16A34A]',
    ping: 'bg-[#16A34A]',
    pill: 'bg-emerald-50 text-[#16A34A] border-emerald-200',
    label: 'Live',
  },
  ai: {
    dot: 'bg-[#1746D2]',
    ping: 'bg-[#1746D2]',
    pill: 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50',
    label: 'AI Online',
  },
  syncing: {
    dot: 'bg-[#3B82F6]',
    ping: 'bg-[#3B82F6]',
    pill: 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50',
    label: 'Syncing',
  },
  optimal: {
    dot: 'bg-[#16A34A]',
    ping: null,
    pill: 'bg-emerald-50 text-[#16A34A] border-emerald-200',
    label: 'Optimal',
  },
  warning: {
    dot: 'bg-[#F59E0B]',
    ping: 'bg-[#F59E0B]',
    pill: 'bg-amber-50 text-[#F59E0B] border-amber-200',
    label: 'Attention Required',
  },
  error: {
    dot: 'bg-[#DC2626]',
    ping: 'bg-[#DC2626]',
    pill: 'bg-red-50 text-[#DC2626] border-red-200',
    label: 'Action Required',
  },
  offline: {
    dot: 'bg-[#64748B]',
    ping: null,
    pill: 'bg-[var(--color-surface-base)] text-[#64748B] border-[#E2E8F0]',
    label: 'Offline',
  },
};

export default function StatusIndicator({
  status = 'live',
  label,
  showLabel = true,
  variant = 'pill', // 'pill' | 'dot'
  ping = true,
  className,
}) {
  const cfg = statusConfig[status] || statusConfig.live;
  const displayLabel = label || cfg.label;

  if (variant === 'dot') {
    return (
      <div className={cn('inline-flex items-center gap-2', className)}>
        <span className="relative flex h-2 w-2">
          {ping && cfg.ping && (
            <span className={cn('animate-ping-slow absolute inline-flex h-full w-full rounded-full opacity-75', cfg.ping)} />
          )}
          <span className={cn('relative inline-flex rounded-full h-2 w-2', cfg.dot)} />
        </span>
        {showLabel && <span className="text-xs text-[#64748B] font-medium">{displayLabel}</span>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border select-none',
        cfg.pill,
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        {ping && cfg.ping && (
          <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', cfg.ping)} />
        )}
        <span className={cn('relative inline-flex rounded-full h-1.5 w-1.5', cfg.dot)} />
      </span>
      <span>{displayLabel}</span>
    </div>
  );
}
