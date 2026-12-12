import React from 'react';
import { cn } from '@/utils/cn';

export interface ProgressProps {
  value: number; // 0 to 100
  label?: string;
  showValue?: boolean;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'agent';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  label,
  showValue = false,
  variant = 'primary',
  size = 'md',
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, value));

  const variants = {
    primary: 'bg-gradient-to-r from-brand-600 to-cyanAccent',
    success: 'bg-gradient-to-r from-emerald-600 to-emerald-400',
    warning: 'bg-gradient-to-r from-amber-600 to-amber-400',
    danger: 'bg-gradient-to-r from-rose-600 to-rose-400',
    agent: 'bg-gradient-to-r from-brand-600 via-agentPurple to-cyanAccent',
  };

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-semibold">
          {label && <span className="text-secondary">{label}</span>}
          {showValue && <span className="text-muted font-mono">{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className={cn('w-full bg-surface-hover rounded-full overflow-hidden', sizes[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500 ease-out', variants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export interface CircularProgressProps {
  value: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'agent';
  className?: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 110,
  strokeWidth = 9,
  label,
  sublabel,
  variant = 'primary',
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const colorMap = {
    primary: '#6366f1',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    agent: '#a855f7',
  };

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#1e293b"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colorMap[variant]}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-xl font-display font-extrabold text-primary leading-none">
          {Math.round(percentage)}%
        </span>
        {label && <span className="text-[10px] font-semibold uppercase tracking-wider text-muted mt-1">{label}</span>}
        {sublabel && <span className="text-[9px] text-muted">{sublabel}</span>}
      </div>
    </div>
  );
};
