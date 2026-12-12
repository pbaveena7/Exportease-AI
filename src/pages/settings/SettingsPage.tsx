import React, { useState } from 'react';
import { Settings, Shield, Bell, Key, Monitor, Moon, Sun, MonitorSmartphone } from 'lucide-react';
import { Card, Input, Button } from '@/components/ui';
import { useUiStore } from '@/stores/uiStore';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('appearance');
  const { theme, toggleTheme } = useUiStore();

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Monitor },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API & Integrations', icon: Key },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-12">
      
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 flex items-center gap-3">
          <Settings className="text-indigo-400" /> Settings
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Configure your workspace preferences, security, and global theme.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 shrink-0 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                }`}
              >
                <Icon size={18} /> {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          
          {activeTab === 'appearance' && (
            <Card className="p-8 bg-slate-900/60 border-slate-800 space-y-8 animate-in fade-in zoom-in-95 duration-300">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Theme Preferences</h3>
                <p className="text-slate-400 text-sm mb-6">Choose how ExportEase AI looks on your device.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button 
                    onClick={toggleTheme}
                    className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 bg-slate-800 hover:border-slate-600'}`}
                  >
                    <Sun size={24} className={theme === 'light' ? 'text-indigo-400' : 'text-slate-400'} />
                    <span className={`font-semibold ${theme === 'light' ? 'text-indigo-400' : 'text-slate-400'}`}>Light Mode</span>
                  </button>
                  <button 
                    onClick={toggleTheme}
                    className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 bg-slate-800 hover:border-slate-600'}`}
                  >
                    <Moon size={24} className={theme === 'dark' ? 'text-indigo-400' : 'text-slate-400'} />
                    <span className={`font-semibold ${theme === 'dark' ? 'text-indigo-400' : 'text-slate-400'}`}>Dark Mode</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-slate-700 bg-slate-800 hover:border-slate-600 opacity-50 cursor-not-allowed">
                    <MonitorSmartphone size={24} className="text-slate-400" />
                    <span className="font-semibold text-slate-400">System Match</span>
                  </button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'api' && (
            <Card className="p-8 bg-slate-900/60 border-slate-800 space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <h3 className="text-xl font-bold text-white">LLM Provider Keys</h3>
              <p className="text-slate-400 text-sm">ExportEase AI uses multi-agent intelligence. You can provide your own API keys for specific models to avoid rate limits.</p>
              
              <div className="space-y-4 pt-4">
                <Input label="OpenAI API Key (GPT-4o)" type="password" placeholder="sk-..." className="bg-slate-900/50 font-mono" />
                <Input label="Anthropic API Key (Claude 3.5 Sonnet)" type="password" placeholder="sk-ant-..." className="bg-slate-900/50 font-mono" />
                <Input label="Google Gemini API Key" type="password" placeholder="AIza..." className="bg-slate-900/50 font-mono" />
              </div>

              <div className="pt-4">
                <Button variant="primary">Save API Keys</Button>
              </div>
            </Card>
          )}

          {(activeTab === 'notifications' || activeTab === 'security') && (
            <Card className="p-8 bg-slate-900/60 border-slate-800 flex items-center justify-center min-h-[300px] animate-in fade-in zoom-in-95 duration-300">
              <p className="text-slate-500">This configuration pane is currently under development.</p>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};
