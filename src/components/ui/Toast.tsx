import React from 'react';
import clsx from 'clsx';
import { CheckCircle2, AlertTriangle, XCircle, Info, Sparkles, X } from 'lucide-react';
import './Toast.css';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'warning' | 'error' | 'info' | 'agent';
  duration?: number;
}

export interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 size={18} className="toast-icon-success" />,
          warning: <AlertTriangle size={18} className="toast-icon-warning" />,
          error: <XCircle size={18} className="toast-icon-error" />,
          info: <Info size={18} className="toast-icon-info" />,
          agent: <Sparkles size={18} className="toast-icon-agent" />,
        };

        const type = toast.type || 'info';

        return (
          <div key={toast.id} className={clsx('toast-item', `toast-${type}`)}>
            <div className="toast-icon">{icons[type]}</div>
            <div className="toast-body">
              <h5 className="toast-title">{toast.title}</h5>
              {toast.description && <p className="toast-description">{toast.description}</p>}
            </div>
            <button
              className="toast-dismiss-btn"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
