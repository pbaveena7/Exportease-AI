import React from 'react';
import { Badge } from '@/components/ui';

const MOCK_FEED = [
  { id: 1, agent: 'DGFT', subText: 'Trade Notice 15/2023-24', section: 'Section: 4.2', relevance: '94%', time: '2m ago', confidence: 'High' },
  { id: 2, agent: 'APEDA', subText: 'Export of Turmeric to EU', section: 'Section: Phytosanitary', relevance: '91%', time: '3m ago', confidence: 'High' },
  { id: 3, agent: 'FSSAI', subText: 'Food Safety Compliance', section: 'Section: 2.1.3', relevance: '88%', time: '5m ago', confidence: 'High' },
];

export const LiveEvidenceFeed: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* Agent Pipeline Visual */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
          <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">1</div>
          <div>
            <div className="text-sm font-semibold text-slate-800">Product Intelligence Agent</div>
            <div className="text-[10px] text-emerald-600 font-medium">Completed • Confidence: 96%</div>
          </div>
          <span className="text-[10px] text-slate-400 ml-auto">2m ago</span>
        </div>

        <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">2</div>
          <div>
            <div className="text-sm font-semibold text-slate-800">HS Classification Agent</div>
            <div className="text-[10px] text-emerald-600 font-medium">Completed • Confidence: 91%</div>
          </div>
          <span className="text-[10px] text-slate-400 ml-auto">4m ago</span>
        </div>

        <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <div className="w-6 h-6 rounded-full border-2 border-blue-500 text-blue-600 flex items-center justify-center text-[10px] font-bold relative">
            3
            <div className="absolute inset-[-4px] border border-blue-200 rounded-full animate-ping"></div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-800 text-blue-600">Compliance Agent</div>
            <div className="text-[10px] text-slate-500">Searching regulatory sources...</div>
          </div>
          <div className="w-4 h-4 ml-auto border-2 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
        </div>

        {[
          { num: 4, name: 'Document Agent' },
          { num: 5, name: 'Market Intelligence Agent' },
          { num: 6, name: 'Risk Agent' },
          { num: 7, name: 'Export Planner Agent' },
        ].map((agent, i) => (
          <div key={agent.num} className="flex items-center gap-3 opacity-50 animate-fade-in-up" style={{ animationDelay: `${(i + 4) * 50}ms` }}>
            <div className="w-6 h-6 rounded-full border border-slate-300 text-slate-400 flex items-center justify-center text-[10px] font-bold">{agent.num}</div>
            <div>
              <div className="text-sm font-medium text-slate-600">{agent.name}</div>
              <div className="text-[10px] text-slate-400">Waiting</div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Sources Feed */}
      <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4 border-t border-slate-100 pt-6">Live Evidence Feed</h4>
      <div className="space-y-3">
        {MOCK_FEED.map((item, i) => (
          <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-white shadow-sm relative overflow-hidden animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold">i</div>
                <span className="font-bold text-slate-800 text-sm">{item.agent}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
            </div>
            
            <p className="text-xs text-slate-600 mb-2">{item.subText}</p>
            
            <div className="flex items-center justify-between mt-3">
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500">{item.section}</div>
                <div className="text-[10px] text-slate-500">Relevance: <span className="text-emerald-600 font-bold">{item.relevance}</span></div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">{item.confidence}</span>
                <span className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer">View Source</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center pt-4">
        <span className="text-xs font-medium text-blue-600 hover:underline cursor-pointer">View all sources &rarr;</span>
      </div>
    </div>
  );
};
