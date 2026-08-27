import React from 'react';
import { cn } from '../../lib/cn';

const variants = {
  default: 'bg-[var(--color-surface-base)] text-[var(--color-secondary)] border-[var(--color-border-base)]',
  navy: 'bg-[#0B1736]/10 text-[var(--color-primary)] border-[#0B1736]/20 font-semibold',
  primary: 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50 font-semibold',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold',
  warning: 'bg-amber-50 text-amber-800 border-amber-200 font-semibold',
  danger: 'bg-red-50 text-red-700 border-red-200 font-semibold',
  info: 'bg-sky-50 text-sky-700 border-sky-200 font-semibold',
  ai: 'bg-indigo-950/50 text-[#1746D2] border-indigo-900/50 font-semibold',
};

const dotColors = {
  default: 'bg-slate-400',
  navy: 'bg-[#0B1736]',
  primary: 'bg-[#1746D2]',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  info: 'bg-sky-500',
  ai: 'bg-[#1746D2]',
};

const sizes = {
  xs: 'text-[10px] px-1.5 py-0.5 rounded-md gap-1 font-medium',
  sm: 'text-xs px-2 py-0.5 rounded-md gap-1.5 font-medium',
  md: 'text-xs px-2.5 py-1 rounded-lg gap-1.5 font-semibold',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
  pulse = false,
  icon: Icon,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center border select-none leading-none tabular-nums',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {pulse && (
            <span
              className={cn(
                'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                dotColors[variant]
              )}
            />
          )}
          <span className={cn('relative inline-flex rounded-full h-1.5 w-1.5', dotColors[variant])} />
        </span>
      )}
      {Icon && <Icon size={size === 'xs' ? 10 : 12} className="shrink-0" />}
      {children}
    </span>
  );
}
