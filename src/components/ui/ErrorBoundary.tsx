import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-rose-500/20 bg-rose-950/20 max-w-2xl mx-auto mt-12" role="alert" aria-live="assertive">
          <div className="p-4 bg-rose-900/40 border border-rose-500/30 rounded-2xl mb-4">
            <AlertTriangle size={32} className="text-rose-400" />
          </div>
          <h2 className="text-lg font-bold text-primary mb-2">Something went wrong</h2>
          <p className="text-sm text-rose-300/80 max-w-md mb-6">
            The application encountered an unexpected error. This has been logged for our engineering team.
          </p>
          <div className="bg-surface-elevated/50 p-4 rounded text-left text-xs font-mono text-rose-200/50 w-full mb-6 overflow-auto max-h-32">
            {this.state.error?.toString()}
          </div>
          <Button 
            variant="primary" 
            leftIcon={<RefreshCw size={16} />} 
            onClick={() => window.location.reload()}
            aria-label="Reload the application"
          >
            Reload Application
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
