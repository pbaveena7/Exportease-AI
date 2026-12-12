import React from 'react';

export const AiConfidence: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center animate-fade-in-up" style={{ animationDelay: '100ms' }}>
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* SVG Donut Chart */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle 
            cx="50" cy="50" r="40" 
            fill="none" stroke="#f1f5f9" strokeWidth="8" 
          />
          {/* Main Confidence (Blue) */}
          <circle 
            cx="50" cy="50" r="40" 
            fill="none" stroke="#3b82f6" strokeWidth="8" 
            strokeLinecap="round"
            strokeDasharray="251.2" // 2 * PI * 40
            strokeDashoffset={251.2 * (1 - 0.91)} // 91%
            className="transition-all duration-1500 ease-out"
          />
          {/* Validation sliver (Emerald) - placed at the end of the blue stroke conceptually */}
          {/* In a real chart library this is stacked, here we simplify */}
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-slate-800">91%</span>
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mt-1">High Confidence</span>
        </div>
      </div>
      
      <p className="text-xs text-slate-500 mt-4 text-center">
        Based on 7 verified sources
      </p>
    </div>
  );
};
