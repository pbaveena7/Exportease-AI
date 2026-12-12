import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, Sparkles, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'agent';
  title?: string;
  children: React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  onDismiss,
  className,
}) => {
  const icons = {
    info: <Info className="text-cyan-400 shrink-0 mt-0.5" size={18} />,
    success: <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />,
    warning: <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={18} />,
    danger: <AlertCircle className="text-rose-400 shrink-0 mt-0.5" size={18} />,
    agent: <Sparkles className="text-purple-400 shrink-0 mt-0.5" size={18} />,
  };

  const variants = {
    info: 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200',
    success: 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200',
    warning: 'bg-amber-950/40 border-amber-500/30 text-amber-200',
    danger: 'bg-rose-950/40 border-rose-500/30 text-rose-200',
    agent: 'bg-purple-950/40 border-purple-500/30 text-purple-200',
  };

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md',
        variants[variant],
        className
      )}
      role="alert"
    >
      {icons[variant]}
      <div className="flex-1 text-xs leading-relaxed">
        {title && <h5 className="font-bold text-sm mb-0.5 text-primary">{title}</h5>}
        <div>{children}</div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="p-1 rounded text-muted hover:text-primary hover:bg-white/5 transition-colors"
          aria-label="Dismiss alert"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};
