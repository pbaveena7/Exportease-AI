import React from 'react';
import { Button } from '@/components/ui';
import { Plus, Sparkles, ShieldCheck, UploadCloud, FileText } from 'lucide-react';

export const QuickActions: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-3 w-full animate-fade-in-up">
      <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 h-10 w-full flex justify-center text-xs">
        <Plus size={14} className="mr-1.5" /> New Export Analysis
      </Button>
      
      <Button variant="outline" className="border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 h-10 w-full flex justify-center text-xs">
        <Sparkles size={14} className="mr-1.5" /> Ask AI Copilot
      </Button>

      <Button variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 h-10 w-full flex justify-center text-xs">
        <ShieldCheck size={14} className="mr-1.5" /> Review Compliance
      </Button>

      <Button variant="outline" className="border-slate-200 text-slate-700 bg-white hover:bg-slate-50 h-10 w-full flex justify-center text-xs">
        <UploadCloud size={14} className="mr-1.5" /> Upload Document
      </Button>

      <div className="col-span-2 pt-2 text-center">
        <span className="text-xs font-medium text-blue-600 hover:underline cursor-pointer flex items-center justify-center gap-1">
          <FileText size={12} /> View Export Plan
        </span>
      </div>
    </div>
  );
};
