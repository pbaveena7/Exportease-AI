import React from 'react';
import { Menu, Bell, Search, Globe, ChevronDown } from 'lucide-react';
import { useUiStore } from '@/stores/uiStore';

export const Header: React.FC = () => {
  const { toggleSidebar, setCommandPaletteOpen } = useUiStore();

  return (
    <header className="h-20 px-6 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-30 w-full shrink-0 animate-fade-in-up" style={{ animationDuration: '0.4s' }}>
      {/* Left section: Hamburger (Mobile Only) */}
      <div className="flex items-center lg:hidden">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Spacer for desktop since left area might be empty or used by page headers */}
      <div className="hidden lg:block flex-1"></div>

      {/* Right Controls Container */}
      <div className="flex items-center gap-6 ml-auto">
        {/* Search Bar / Command Palette Trigger */}
        <div 
          className="hidden md:flex relative w-[320px] cursor-pointer group"
          onClick={() => setCommandPaletteOpen(true)}
        >
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-500 transition-colors">
            <Search size={16} />
          </div>
          <div className="w-full h-10 bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 flex items-center justify-between text-sm group-hover:border-indigo-500 group-hover:ring-1 group-hover:ring-indigo-500 transition-all text-slate-400">
            <span>Search projects, tools...</span>
            <div className="flex items-center gap-1">
              <kbd className="font-sans font-semibold text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded border border-slate-300">⌘</kbd>
              <kbd className="font-sans font-semibold text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded border border-slate-300">K</kbd>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <button
          className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors relative"
          aria-label="View notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 border-2 border-white text-[9px] font-bold text-white flex items-center justify-center leading-none">
            3
          </span>
        </button>

        {/* Language Selector */}
        <div className="hidden sm:flex items-center gap-1.5 text-slate-600 hover:text-indigo-600 cursor-pointer font-medium text-sm px-2 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
          <Globe size={16} />
          <span>English</span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>

        {/* User Profile (Mobile/Tablet fallback since Sidebar has the main one, but the mockup shows it in the header too for some screens) */}
        <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer lg:hidden">
          <img src="https://ui-avatars.com/api/?name=Anita+Kumari&background=4f46e5&color=fff" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};
