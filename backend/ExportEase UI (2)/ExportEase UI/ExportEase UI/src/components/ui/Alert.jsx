import React from 'react';
import { Info, CheckCircle2, AlertTriangle, AlertOctagon, Sparkles } from 'lucide-react';
import { cn } from '../../lib/cn';

const variants = {
  info: {
    container: 'bg-indigo-950/50/80 border-indigo-900/50 text-blue-900',
    icon: Info,
    iconColor: 'text-[#1746D2]',
  },
  success: {
    container: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
  },
  warning: {
    container: 'bg-amber-50/80 border-amber-200 text-amber-900',
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
  },
  error: {
    container: 'bg-red-50/80 border-red-200 text-red-900',
    icon: AlertOctagon,
    iconColor: 'text-red-600',
  },
  ai: {
    container: 'bg-indigo-950/50/90 border-indigo-900/50 text-[var(--color-primary)]',
    icon: Sparkles,
    iconColor: 'text-[#1746D2]',
  },
};

export default function Alert({
  variant = 'info',
  title,
  children,
  action,
  className,
}) {
  const cfg = variants[variant] || variants.info;
  const Icon = cfg.icon;

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border transition-all text-xs leading-relaxed',
        cfg.container,
        className
      )}
    >
      <div className={cn('p-1 rounded-lg shrink-0 mt-0.5', cfg.iconColor)}>
        <Icon size={16} />
      </div>

      <div className="flex-1 min-w-0">
        {title && <h4 className="font-bold text-[var(--color-primary)] mb-1">{title}</h4>}
        <div className="text-[var(--color-secondary)]">{children}</div>
      </div>

      {action && <div className="shrink-0 ml-2">{action}</div>}
    </div>
  );
}
