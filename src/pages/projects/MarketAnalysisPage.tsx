import React, { useState } from 'react';
import { TrendingUp, DollarSign, PieChart, Calculator, Globe2 } from 'lucide-react';
import { Card, Badge, Input, Progress } from '@/components/ui';
import { formatUSD } from '@/utils/formatters';

export const MarketAnalysisPage: React.FC = () => {
  const [fobPrice, setFobPrice] = useState(8.5);
  const [freightPerKg, setFreightPerKg] = useState(0.32);
  const [vatPct, setVatPct] = useState(7.0);

  const cifPrice = fobPrice + freightPerKg;
  const landedCost = cifPrice * (1 + vatPct / 100) + 0.08; // Terminal handling
  const retailBenchmark = 28.5; // Retail price per kg in EU
  const grossMargin = ((retailBenchmark - landedCost) / retailBenchmark) * 100;

  return (
    <div className="space-y-6">
      <div className="border-b border-subtle pb-4">
        <h2 className="text-xl font-bold text-primary flex items-center gap-2">
          <span>Target Market Intelligence & Landed Cost Simulation</span>
          <Badge variant="primary">Germany (EU)</Badge>
        </h2>
        <p className="text-xs text-muted mt-1">
          Market demand trends, supplying country competition, and dynamic landed cost margin calculator.
        </p>
      </div>

      {/* Market Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="p-5">
          <div className="text-xs text-muted font-medium">EU Market Size</div>
          <div className="text-2xl font-black font-display text-primary mt-1">$148.5M</div>
          <div className="text-[11px] text-emerald-400 mt-0.5">+12.8% Annual Growth</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted font-medium">India Market Share</div>
          <div className="text-2xl font-black font-display text-brand-400 mt-1">48.2%</div>
          <div className="text-[11px] text-muted mt-0.5">Top Supplying Origin</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted font-medium">Average EU Retail Price</div>
          <div className="text-2xl font-black font-display text-emerald-400 mt-1">$28.50 / kg</div>
          <div className="text-[11px] text-muted mt-0.5">Organic Bio-Label Premium</div>
        </Card>
      </div>

      {/* Landed Cost Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <h4 className="text-sm font-bold text-primary flex items-center gap-2">
            <Calculator size={16} className="text-brand-400" />
            <span>Interactive Landed Cost Simulator</span>
          </h4>

          <div className="space-y-4">
            <Input
              label="FOB Unit Price ($/kg)"
              type="number"
              step="0.1"
              value={fobPrice}
              onChange={(e) => setFobPrice(Number(e.target.value))}
            />
            <Input
              label="Ocean Freight per kg ($/kg)"
              type="number"
              step="0.01"
              value={freightPerKg}
              onChange={(e) => setFreightPerKg(Number(e.target.value))}
            />
            <Input
              label="German Import VAT Rate (%)"
              type="number"
              value={vatPct}
              onChange={(e) => setVatPct(Number(e.target.value))}
            />
          </div>
        </Card>

        <Card className="p-6 space-y-4 bg-surface-elevated/90 border border-emerald-500/30">
          <h4 className="text-sm font-bold text-primary flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-400" />
            <span>Landed Cost & Profit Margin Result</span>
          </h4>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">Estimated CIF Port Hamburg:</span>
              <strong className="text-primary font-mono text-sm">${cifPrice.toFixed(2)} / kg</strong>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">Total Landed Cost (Duty Paid):</span>
              <strong className="text-brand-400 font-mono text-base font-bold">${landedCost.toFixed(2)} / kg</strong>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
              <span className="text-emerald-300 font-bold">Estimated Exporter Margin:</span>
              <strong className="text-emerald-400 font-mono text-lg font-black">{grossMargin.toFixed(1)}%</strong>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
