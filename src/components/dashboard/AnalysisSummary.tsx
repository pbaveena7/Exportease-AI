import React from 'react';

export const AnalysisSummary: React.FC = () => {
  return (
    <div className="w-full">
      <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">Analysis Summary</h4>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600 font-medium">Agents Completed</span>
          <span className="text-slate-800 font-bold">2 / 7</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600 font-medium">Sources Found</span>
          <span className="text-slate-800 font-bold">7</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-600 font-medium">Warnings</span>
          <span className="text-emerald-600 font-bold">0</span>
        </div>
        <div className="flex justify-between items-center text-sm pt-3 border-t border-slate-100">
          <span className="text-slate-600 font-medium">Estimated Time</span>
          <span className="text-slate-800 font-bold">3 - 5 mins</span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <h5 className="text-xs font-bold text-blue-800 mb-1">Why we ask for more time?</h5>
        <p className="text-[10px] text-blue-600/80 leading-relaxed">
          Our AI agents are validating information from multiple authoritative sources to ensure accuracy and compliance.
        </p>
      </div>
    </div>
  );
};
