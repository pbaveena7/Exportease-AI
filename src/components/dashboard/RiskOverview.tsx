import React from 'react';
import { cn } from '@/utils/cn';

export const RiskOverview: React.FC = () => {
  // Creating a simple CSS semi-circle gauge representation
  return (
    <div className="flex items-center gap-8 w-full animate-fade-in-up">
      {/* Gauge Visual */}
      <div className="relative w-32 h-16 flex justify-center overflow-hidden shrink-0">
        {/* Background Arc */}
        <div className="absolute w-32 h-32 rounded-full border-[16px] border-slate-100 top-0"></div>
        
        {/* Progress Arc (Amber ~40%) */}
        <div className="absolute w-32 h-32 rounded-full border-[16px] border-transparent border-t-amber-500 border-l-amber-500 top-0 rotate-45 transform origin-center transition-transform duration-1000"></div>
        
        {/* Center Text */}
        <div className="absolute bottom-0 text-center w-full flex flex-col items-center">
          <span className="text-3xl font-bold text-slate-800 leading-none">42</span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 mt-1">Overall Risk Score</span>
          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mt-1 border border-amber-200">AMBER</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
            <span className="font-medium text-slate-600">High Risk</span>
          </div>
          <span className="font-bold text-slate-800">2</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
            <span className="font-medium text-slate-600">Medium Risk</span>
          </div>
          <span className="font-bold text-slate-800">4</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="font-medium text-slate-600">Low Risk</span>
          </div>
          <span className="font-bold text-slate-800">2</span>
        </div>
      </div>
    </div>
  );
};
