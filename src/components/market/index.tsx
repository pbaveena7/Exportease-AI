import React from 'react';
import { MarketIntelligence } from '@/types';
import { Card, CitationCard } from '@/components/ui';
import { TrendingUp, AlertTriangle, Lightbulb, MapPin, Package, BarChart3 } from 'lucide-react';

export const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <Card className="p-5 border-subtle bg-surface-elevated/40 flex items-center gap-4">
    <div className="p-3 bg-surface-hover rounded-lg text-brand-400">
      {icon}
    </div>
    <div>
      <div className="text-sm text-muted font-medium">{title}</div>
      <div className="text-2xl font-bold text-primary">{value}</div>
    </div>
  </Card>
);

export const DataNotAvailable: React.FC<{ message?: string }> = ({ message = "Quantitative trade statistics are currently unavailable for this specific product-market combination." }) => (
  <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-medium rounded-xl bg-surface-elevated/20 text-muted">
    <BarChart3 size={32} className="mb-3 opacity-50" />
    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Data Not Available</h4>
    <p className="text-sm text-center max-w-md">{message}</p>
  </div>
);

export const MarketSummaryCard: React.FC<{ market: MarketIntelligence }> = ({ market }) => (
  <Card className="p-6 border-subtle bg-brand-900/10 relative overflow-hidden">
    <div className="absolute top-0 right-0 p-32 bg-brand-500/5 blur-[100px] rounded-full pointer-events-none" />
    <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-subtle">
      <div className="flex items-center gap-2 text-secondary bg-surface-elevated px-3 py-1.5 rounded-lg border border-medium">
        <MapPin size={16} className="text-brand-400" />
        <span className="font-semibold">{market.destination}</span>
      </div>
      <div className="flex items-center gap-2 text-secondary bg-surface-elevated px-3 py-1.5 rounded-lg border border-medium">
        <Package size={16} className="text-purple-400" />
        <span className="font-semibold">{market.product}</span>
      </div>
    </div>
    
    <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
      <TrendingUp className="text-brand-400" /> Executive Market Summary
    </h3>
    <p className="text-secondary leading-relaxed text-sm max-w-4xl">
      {market.summary}
    </p>
  </Card>
);

export const MarketList: React.FC<{ title: string; items: string[]; type: 'opportunity' | 'risk' }> = ({ title, items, type }) => (
  <Card className="p-6 border-subtle bg-surface-elevated/40 h-full">
    <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${type === 'opportunity' ? 'text-emerald-400' : 'text-orange-400'}`}>
      {type === 'opportunity' ? <Lightbulb size={20} /> : <AlertTriangle size={20} />}
      {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3 text-sm text-secondary">
          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${type === 'opportunity' ? 'bg-emerald-500' : 'bg-orange-500'}`} />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
    {items.length === 0 && (
      <div className="text-sm text-muted italic py-4">No specific {type === 'opportunity' ? 'opportunities' : 'risks'} identified.</div>
    )}
  </Card>
);
