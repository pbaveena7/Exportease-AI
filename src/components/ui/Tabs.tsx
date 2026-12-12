import React from 'react';
import { cn } from '@/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'underline' | 'pills' | 'segmented';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pills',
  className,
}) => {
  return (
    <div
      className={cn(
        'flex items-center gap-1.5 overflow-x-auto scrollbar-none',
        variant === 'segmented' && 'bg-surface-elevated/80 p-1 rounded-xl border border-subtle',
        variant === 'underline' && 'border-b border-subtle gap-6',
        className
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            className={cn(
              'inline-flex items-center gap-2 text-xs font-semibold whitespace-nowrap transition-all duration-150',
              // Pills
              variant === 'pills' && [
                'px-3.5 py-2 rounded-lg',
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                  : 'text-muted hover:text-primary hover:bg-surface-hover/60',
              ],
              // Segmented
              variant === 'segmented' && [
                'px-3 py-1.5 rounded-lg',
                isActive
                  ? 'bg-surface-hover text-white shadow-sm border border-medium'
                  : 'text-muted hover:text-primary',
              ],
              // Underline
              variant === 'underline' && [
                'pb-3 pt-1 border-b-2 -mb-px',
                isActive
                  ? 'border-brand-500 text-brand-400 font-bold'
                  : 'border-transparent text-muted hover:text-primary hover:border-medium',
              ],
              tab.disabled && 'opacity-40 cursor-not-allowed'
            )}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/10 text-secondary font-mono">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
