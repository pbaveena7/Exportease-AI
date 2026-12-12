import React from 'react';
import { SearchX } from 'lucide-react';
import { Card } from './Card';

export const InsufficientEvidence: React.FC<{ message?: string; suggestion?: string }> = ({ 
  message = "Insufficient Evidence",
  suggestion = "The AI agent could not find enough verified sources to make a confident determination. Please manually review or provide additional context."
}) => (
  <Card className="p-6 border-medium bg-surface-hover/30 text-secondary">
    <div className="flex items-start gap-4">
      <div className="p-3 bg-surface-elevated rounded-lg text-muted shrink-0">
        <SearchX size={24} />
      </div>
      <div>
        <h4 className="font-bold text-primary mb-1">{message}</h4>
        <p className="text-sm text-muted">{suggestion}</p>
      </div>
    </div>
  </Card>
);
