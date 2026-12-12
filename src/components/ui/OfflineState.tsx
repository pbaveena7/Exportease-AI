import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export const OfflineState: React.FC<{ onRetry?: () => void }> = ({ onRetry }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-medium bg-surface-elevated/50" role="alert" aria-live="assertive">
    <div className="p-3 bg-surface-hover rounded-full mb-4">
      <WifiOff size={28} className="text-muted" />
    </div>
    <h3 className="text-lg font-bold text-primary mb-2">Connection Lost</h3>
    <p className="text-sm text-muted mb-6 max-w-sm">
      We are unable to reach the ExportEase AI servers. Please check your internet connection or try again.
    </p>
    {onRetry && (
      <Button variant="outline" leftIcon={<RefreshCw size={16} />} onClick={onRetry}>
        Reconnect
      </Button>
    )}
  </div>
);
