import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred while loading this component.',
  onRetry,
  className = ''
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-6 text-center border border-red-900/30 bg-red-950/10 rounded-xl ${className}`}>
      <div className="w-16 h-16 rounded-full bg-red-900/20 flex items-center justify-center mb-4">
        <AlertCircle size={32} className="text-red-500" />
      </div>
      <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
      <p className="text-sm text-muted max-w-md mb-6">{message}</p>
      
      {onRetry && (
        <Button variant="outline" onClick={onRetry} leftIcon={<RefreshCw size={16} />}>
          Try Again
        </Button>
      )}
    </div>
  );
};
