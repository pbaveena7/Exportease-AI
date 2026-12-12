import React from 'react';
import { ShieldCheck, PackageSearch, FileText, Globe2, AlertTriangle, CheckCircle2 } from 'lucide-react';

const MOCK_ACTIVITY = [
  { id: 1, title: 'Compliance analysis completed', subtitle: 'Turmeric Powder → Germany', time: '2h ago', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { id: 2, title: 'HS Classification completed', subtitle: 'Turmeric Powder → Germany', time: '4h ago', icon: PackageSearch, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 3, title: 'Document requirements identified', subtitle: 'Turmeric Powder → Germany', time: '4h ago', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { id: 4, title: 'Market intelligence updated', subtitle: 'Cotton Garments → UAE', time: '6h ago', icon: Globe2, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { id: 5, title: 'Risk assessment updated', subtitle: 'Handmade Products → USA', time: '7h ago', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
];

export const RecentActivity: React.FC = () => {
  return (
    <div className="w-full relative">
      <div className="absolute left-[15px] top-4 bottom-4 w-px bg-slate-200 z-0"></div>
      
      <div className="space-y-6 relative z-10">
        {MOCK_ACTIVITY.map((activity, i) => (
          <div key={activity.id} className="flex gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms`, opacity: 0, animationFillMode: 'forwards' }}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 border-white shadow-sm relative z-10 ${activity.bg} ${activity.color}`}>
              <activity.icon size={14} />
            </div>
            
            <div className="flex-1 flex justify-between items-start pt-1">
              <div>
                <h4 className="text-sm font-semibold text-slate-700 leading-none">{activity.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{activity.subtitle}</p>
              </div>
              <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap ml-4">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
