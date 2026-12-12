import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useMarketStore } from '@/stores/marketStore';
import { MarketSummaryCard, MarketList, StatCard, DataNotAvailable } from '@/components/market';
import { Loader2, Globe2, AlertCircle, TrendingUp, DollarSign, Percent, BarChart3 } from 'lucide-react';
import { Alert } from '@/components/ui';

export const MarketPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { marketData, isLoading, error, fetchMarketData } = useMarketStore();

  useEffect(() => {
    if (projectId) {
      fetchMarketData(projectId);
    } else {
      fetchMarketData('demo-project');
    }
  }, [projectId, fetchMarketData]);

  if (isLoading && !marketData) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p>Analyzing global market intelligence data...</p>
      </div>
    );
  }

  if (error && !marketData) {
    return (
      <Alert variant="danger" title="Market Data Error" icon={<AlertCircle />}>
        {error}
      </Alert>
    );
  }

  if (!marketData) {
    return null;
  }

  const renderTradeData = () => {
    if (!marketData.trade_data || marketData.trade_data.length === 0) {
      return <DataNotAvailable />;
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {marketData.trade_data.map((stat, idx) => {
          let icon = <BarChart3 size={20} />;
          if (stat.metric.toLowerCase().includes('price') || stat.metric.toLowerCase().includes('usd')) {
            icon = <DollarSign size={20} />;
          } else if (stat.metric.toLowerCase().includes('tariff') || stat.metric.toLowerCase().includes('percent')) {
            icon = <Percent size={20} />;
          } else if (stat.metric.toLowerCase().includes('growth') || stat.metric.toLowerCase().includes('trend')) {
            icon = <TrendingUp size={20} />;
          }

          return (
            <StatCard 
              key={idx} 
              title={stat.metric} 
              value={stat.metric.toLowerCase().includes('usd') ? `$${stat.value.toLocaleString()}` : stat.metric.toLowerCase().includes('percent') ? `${stat.value}%` : stat.value.toLocaleString()} 
              icon={icon} 
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="border-b border-subtle pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-2">
            <Globe2 className="text-brand-400" /> Market Intelligence
          </h1>
          <p className="text-sm text-muted mt-1">
            Global insights, requirements, and competitive analysis for your selected destination.
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted uppercase font-bold mb-1">AI Confidence</div>
          <div className="text-xl font-mono text-primary">{(marketData.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      <MarketSummaryCard market={marketData} />

      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-muted mb-4 pl-2 border-l-2 border-brand-500">Quantitative Trade Data</h3>
        {renderTradeData()}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MarketList title="Market Opportunities" items={marketData.opportunities} type="opportunity" />
        <MarketList title="Market Risks & Barriers" items={marketData.risks} type="risk" />
      </div>
    </div>
  );
};
