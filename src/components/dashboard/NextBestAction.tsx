import React from 'react';
import { Button } from '@/components/ui';

export const NextBestAction: React.FC = () => {
  return (
    <div className="w-full flex flex-col justify-between h-full min-h-[120px] animate-fade-in-up">
      <div>
        <h4 className="text-sm font-bold text-slate-800 mb-1">Complete Certificate of Origin</h4>
        <p className="text-xs text-slate-500 mb-2">Required for Turmeric Powder &rarr; Germany</p>
        <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-2 py-0.5 rounded border border-amber-100">Due in 2 days</span>
      </div>
      
      <div className="mt-4">
        <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 text-xs py-1.5 px-4 h-8">
          Take Action
        </Button>
      </div>
    </div>
  );
};
