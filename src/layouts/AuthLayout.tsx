import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Globe2, ScanSearch, CheckCircle2 } from 'lucide-react';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex relative overflow-hidden selection:bg-indigo-500/30 selection:text-white">
      
      {/* Left Panel: Branding & Dynamic Background (Hidden on small screens) */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden bg-slate-900 border-r border-slate-800/60 z-10">
        
        {/* Animated Gradient Background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[90px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '1s' }} />
          
          {/* Subtle grid overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-20 mask-image:linear-gradient(to_bottom,white,transparent)]" />
        </div>

        {/* Header */}
        <div className="relative z-10 animate-fade-in-up">
          <Link to="/" className="inline-flex items-center gap-3 bg-slate-800/40 p-2 pr-4 rounded-xl border border-slate-700/50 backdrop-blur-md hover:bg-slate-800/60 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
              <ScanSearch className="text-white" size={18} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[15px] text-white leading-tight tracking-wide flex items-center gap-2">
                ExportEase <span className="px-1.5 py-0.5 rounded text-[9px] uppercase tracking-widest bg-indigo-500/20 text-indigo-300">AI OS</span>
              </span>
            </div>
          </Link>
        </div>

        {/* Value Proposition */}
        <div className="relative z-10 max-w-lg mt-auto mb-16 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 leading-tight mb-6 tracking-tight">
            The intelligent operating system for global trade.
          </h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            Automate compliance, discover new markets, and streamline export documentation with multi-agent AI designed for modern MSMEs.
          </p>

          <div className="space-y-4">
            {[
              'DGFT FTP 2023–28 & WCO HS 2022 Verified',
              'Real-time automated compliance screening',
              'Intelligent document generation & tracking'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-slate-500 font-medium animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <span className="flex items-center gap-1.5"><Globe2 size={14} /> Built for Global Scale</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Enterprise Security</span>
        </div>
      </div>

      {/* Right Panel: Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-24 relative z-20">
        
        {/* Mobile Header (Only visible on small screens) */}
        <div className="lg:hidden absolute top-6 left-6 flex items-center gap-3 bg-slate-800/40 p-2 pr-4 rounded-xl border border-slate-700/50 backdrop-blur-md">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <ScanSearch className="text-white" size={18} />
          </div>
          <span className="font-bold text-[15px] text-white leading-tight tracking-wide">
            ExportEase
          </span>
        </div>

        {/* Ambient glow behind the form for smaller screens */}
        <div className="lg:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
          <Outlet />
        </div>
        
        {/* Mobile Footer */}
        <div className="lg:hidden absolute bottom-6 w-full text-center text-xs text-slate-500">
          © 2026 EXPORTease AI
        </div>
      </div>

    </div>
  );
};
