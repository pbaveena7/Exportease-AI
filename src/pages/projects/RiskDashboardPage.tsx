import React from 'react';
import { AlertTriangle, ShieldCheck, DollarSign, Ship, Globe2 } from 'lucide-react';
import { Card, Badge, RiskBadge, Alert } from '@/components/ui';

export const RiskDashboardPage: React.FC = () => {
  const riskFactors = [
    {
      category: 'Geopolitical Risk',
      level: 'Low' as const,
      score: 18,
      title: 'Stable India-EU Bilateral Trade Relations',
      impact: 'Ongoing India-EU FTA maintains zero non-tariff friction.',
      mitigation: 'Ensure REX self-declarations reference correct invoice numbers.',
    },
    {
      category: 'Shipping & Logistics Risk',
      level: 'Medium' as const,
      score: 42,
      title: 'Red Sea Transit Delay via Cape of Good Hope',
      impact: 'Ocean transit time extended from 24 days to 36 days to Hamburg.',
      mitigation: 'Use nitrogen flushed multi-layer moisture barrier packaging.',
    },
    {
      category: 'Forex Volatility Risk',
      level: 'Low' as const,
      score: 22,
      title: 'USD/INR Exchange Rate Stability',
      impact: 'Spot rate 87.24 with low 30-day implied volatility.',
      mitigation: 'Book forward contract for 60% of invoice value at 87.40 strike.',
    },
    {
      category: 'Buyer Credit Default Risk',
      level: 'Low' as const,
      score: 15,
      title: 'BioKräuter GmbH Credit Rating AAA',
      impact: '14-year clean credit rating with Euler Hermes / Dun & Bradstreet.',
      mitigation: 'Use Irrevocable Documentary Letter of Credit (LC) or 30% advance.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-subtle pb-4">
        <div>
          <h2 className="text-xl font-bold text-primary flex items-center gap-2">
            <span>Trade Disruption & Geopolitical Risk Radar</span>
            <RiskBadge level="Low" score={24} />
          </h2>
          <p className="text-xs text-muted mt-1">
            Real-time geopolitical monitoring, FX hedging strategies, and ocean transit risk forecasting.
          </p>
        </div>
      </div>

      <Alert variant="warning" title="Ocean Shipping Route Notice">
        Red Sea security alerts continue to route container vessels around Africa's Cape of Good Hope. Average transit time from Nhava Sheva (INNSA) to Port of Hamburg (DEHAM) is currently <strong>36 days</strong> (+12 days standard buffer).
      </Alert>

      {/* Risk Factors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {riskFactors.map((factor, i) => (
          <Card key={i} className="p-6 space-y-3 bg-surface-elevated/80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted uppercase tracking-wider">{factor.category}</span>
              <RiskBadge level={factor.level} score={factor.score} />
            </div>

            <h4 className="font-bold text-sm text-primary">{factor.title}</h4>
            <p className="text-xs text-muted leading-relaxed">{factor.impact}</p>

            <div className="p-3 rounded-xl bg-surface/80 border border-subtle text-xs">
              <span className="font-bold text-emerald-400">AI Mitigation Action: </span>
              <span className="text-secondary">{factor.mitigation}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
