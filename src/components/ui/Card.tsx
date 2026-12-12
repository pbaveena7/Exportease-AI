import React from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glass' | 'agent';
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'glass',
  hoverable = false,
  ...props
}) => {
  const variants = {
    default: 'bg-surface border border-obsidian-border',
    elevated: 'bg-surface-elevated border border-subtle shadow-lg',
    glass: 'bg-surface-elevated/60 backdrop-blur-xl border border-white/10 shadow-xl',
    agent: 'bg-gradient-to-br from-brand-950/40 via-purple-950/20 to-slate-900/60 backdrop-blur-xl border border-purple-500/20 shadow-xl',
  };

  return (
    <div
      className={cn(
        'rounded-xl transition-all duration-200',
        variants[variant],
        hoverable && 'hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-brand-500/10 hover:shadow-2xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
