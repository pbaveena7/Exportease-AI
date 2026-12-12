import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FolderKanban, ShieldCheck, FileText, Globe2, AlertTriangle, Settings, User } from 'lucide-react';
import { useUiStore } from '@/stores/uiStore';

const commands = [
  { id: 'proj', title: 'Export Projects Portfolio', route: '/projects', icon: FolderKanban, category: 'Main' },
  { id: 'new-proj', title: 'Create New Project', route: '/projects/new', icon: FolderKanban, category: 'Main' },
  { id: 'dash', title: 'Global Dashboard', route: '/dashboard', icon: Globe2, category: 'Main' },
  
  { id: 'doc', title: 'Document Generator', route: '/documentation', icon: FileText, category: 'Tools' },
  { id: 'comp', title: 'Compliance Screener', route: '/compliance', icon: ShieldCheck, category: 'Tools' },
  { id: 'risk', title: 'Risk Intelligence', route: '/trade-policy', icon: AlertTriangle, category: 'Tools' },

  { id: 'set', title: 'Settings & Preferences', route: '/settings', icon: Settings, category: 'System' },
  { id: 'prof', title: 'MSME Profile', route: '/profile', icon: User, category: 'System' },
];

export const CommandPalette: React.FC = () => {
  const { isCommandPaletteOpen, setCommandPaletteOpen } = useUiStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isCommandPaletteOpen]);

  useEffect(() => {
    const handleNavigation = (e: KeyboardEvent) => {
      if (!isCommandPaletteOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          navigate(filteredCommands[selectedIndex].route);
          setCommandPaletteOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleNavigation);
    return () => window.removeEventListener('keydown', handleNavigation);
  }, [isCommandPaletteOpen, filteredCommands, selectedIndex, navigate, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 sm:pt-32">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setCommandPaletteOpen(false)}
      />

      {/* Palette */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/60 shadow-2xl rounded-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center px-4 py-4 border-b border-slate-800">
          <Search className="text-indigo-400 mr-3" size={20} />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent border-none text-white focus:outline-none focus:ring-0 text-lg placeholder-slate-500"
            placeholder="Search tools, projects, or settings..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono font-bold bg-slate-800 px-2 py-1 rounded">
            <span>ESC</span>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No results found for "{query}"
            </div>
          ) : (
            <div className="space-y-1">
              {filteredCommands.map((cmd, idx) => {
                const Icon = cmd.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={cmd.id}
                    className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors ${
                      isSelected ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                    onClick={() => {
                      navigate(cmd.route);
                      setCommandPaletteOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                  >
                    <Icon size={18} className={`mr-3 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                    <span className="font-medium flex-1 text-left">{cmd.title}</span>
                    <span className={`text-[10px] uppercase tracking-wider font-bold ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {cmd.category}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
