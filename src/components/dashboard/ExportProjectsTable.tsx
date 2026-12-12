import React from 'react';
import { Badge } from '@/components/ui';
import { cn } from '@/utils/cn';

const MOCK_PROJECTS = [
  { id: 'EXP-2025-087', product: 'Turmeric Powder', destination: 'Germany', progress: 78, risk: 'amber', status: 'In Progress', updated: '2h ago', productIcon: '🌿', destFlag: '🇩🇪' },
  { id: 'EXP-2025-086', product: 'Cotton Garments', destination: 'UAE', progress: 64, risk: 'green', status: 'In Progress', updated: '5h ago', productIcon: '👕', destFlag: '🇦🇪' },
  { id: 'EXP-2025-085', product: 'Handmade Products', destination: 'USA', progress: 42, risk: 'amber', status: 'Review Required', updated: '1d ago', productIcon: '🏺', destFlag: '🇺🇸' },
  { id: 'EXP-2025-084', product: 'Moringa Powder', destination: 'Singapore', progress: 31, risk: 'green', status: 'In Progress', updated: '1d ago', productIcon: '🍃', destFlag: '🇸🇬' },
  { id: 'EXP-2025-083', product: 'Basmati Rice', destination: 'UK', progress: 90, risk: 'green', status: 'Completed', updated: '2d ago', productIcon: '🍚', destFlag: '🇬🇧' },
];

export const ExportProjectsTable: React.FC = () => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-slate-400 font-medium text-xs">
            <th className="pb-3 font-medium px-2">Project</th>
            <th className="pb-3 font-medium px-2">Product</th>
            <th className="pb-3 font-medium px-2">Destination</th>
            <th className="pb-3 font-medium px-2">Progress</th>
            <th className="pb-3 font-medium px-2">Risk</th>
            <th className="pb-3 font-medium px-2">Status</th>
            <th className="pb-3 font-medium px-2 text-right">Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {MOCK_PROJECTS.map((project, i) => (
            <tr key={project.id} className="hover:bg-slate-50/50 transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}>
              <td className="py-3 px-2 text-slate-500 font-medium text-xs">{project.id}</td>
              <td className="py-3 px-2">
                <div className="flex items-center gap-2">
                  <span>{project.productIcon}</span>
                  <span className="font-semibold text-slate-700">{project.product}</span>
                </div>
              </td>
              <td className="py-3 px-2">
                <div className="flex items-center gap-2">
                  <span>{project.destFlag}</span>
                  <span className="text-slate-600">{project.destination}</span>
                </div>
              </td>
              <td className="py-3 px-2">
                <div className="flex items-center gap-2 w-full max-w-[100px]">
                  <span className="text-xs font-semibold text-slate-700 w-8">{project.progress}%</span>
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", project.progress >= 90 ? "bg-emerald-500" : "bg-blue-500")}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </td>
              <td className="py-3 px-2">
                {project.risk === 'amber' ? (
                  <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 uppercase text-[9px] font-bold tracking-wider">Amber</Badge>
                ) : (
                  <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50 uppercase text-[9px] font-bold tracking-wider">Green</Badge>
                )}
              </td>
              <td className="py-3 px-2">
                 <span className={cn(
                   "text-xs font-medium",
                   project.status === 'Completed' ? "text-emerald-600" :
                   project.status === 'Review Required' ? "text-amber-600" : "text-blue-600"
                 )}>
                   {project.status}
                 </span>
              </td>
              <td className="py-3 px-2 text-right text-xs text-slate-400">
                {project.updated}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
