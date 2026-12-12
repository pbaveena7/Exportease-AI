import React from 'react';
import { Binary, ShieldCheck, TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import { Card, Badge, ConfidenceBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, CitationCard } from '@/components/ui';

export const HSClassificationPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-subtle pb-4">
        <div>
          <h2 className="text-xl font-bold text-primary flex items-center gap-2">
            <span>AI HS Code Classification & Tariff Explorer</span>
            <ConfidenceBadge score={98.4} />
          </h2>
          <p className="text-xs text-muted mt-1">
            Automated 8-digit ITC-HS classification verified against Indian Customs & WCO Nomenclature.
          </p>
        </div>
        <Badge variant="success">GRI Rule 1 & 6 Applied</Badge>
      </div>

      {/* Main Classification Card */}
      <Card className="p-6 space-y-4 bg-surface-elevated/90 border border-brand-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-subtle pb-4">
          <div>
            <div className="text-xs font-semibold text-muted uppercase tracking-wider">Locked 8-Digit National Item</div>
            <div className="text-3xl font-black font-mono text-brand-400 mt-1">0910.99.19</div>
            <div className="text-sm font-semibold text-primary mt-1">
              Other Herbal extracts and powders (edible botanicals)
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="primary" size="lg">Export Policy: FREE</Badge>
            <Badge variant="agent" size="lg">RoDTEP: 2.5%</Badge>
          </div>
        </div>

        {/* Taxonomy Hierarchy */}
        <div className="space-y-2 text-xs">
          <h5 className="font-bold text-secondary uppercase text-[10px] tracking-wider">HS Taxonomy Breakdown</h5>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono">
            <div className="p-3 rounded-xl bg-surface/80 border border-subtle">
              <span className="text-muted text-[10px]">Chapter (2-Digit)</span>
              <div className="font-bold text-primary mt-0.5">Chapter 09</div>
              <div className="text-[11px] text-muted truncate">Spices & Herbs</div>
            </div>
            <div className="p-3 rounded-xl bg-surface/80 border border-subtle">
              <span className="text-muted text-[10px]">Heading (4-Digit)</span>
              <div className="font-bold text-primary mt-0.5">Heading 0910</div>
              <div className="text-[11px] text-muted truncate">Ginger, Turmeric, Spices</div>
            </div>
            <div className="p-3 rounded-xl bg-surface/80 border border-subtle">
              <span className="text-muted text-[10px]">Subheading (6-Digit)</span>
              <div className="font-bold text-primary mt-0.5">0910.99</div>
              <div className="text-[11px] text-muted truncate">Other Spices</div>
            </div>
            <div className="p-3 rounded-xl bg-brand-950/40 border border-brand-500/40">
              <span className="text-brand-400 text-[10px]">National Item (8-Digit)</span>
              <div className="font-bold text-brand-300 mt-0.5">0910.99.19</div>
              <div className="text-[11px] text-muted truncate">Herbal Extracts</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Duty & Rebate Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <h4 className="text-sm font-bold text-primary flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-400" />
            <span>Indian Export Duties & Incentives</span>
          </h4>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">Basic Customs Export Duty (BCD):</span>
              <strong className="text-emerald-400 font-mono">0.0% (Duty Free)</strong>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">IGST on Export (with LUT):</span>
              <strong className="text-emerald-400 font-mono">0.0% (Zero-Rated)</strong>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-purple-950/30 border border-purple-500/30">
              <span className="text-purple-300 font-semibold">RoDTEP Incentive Rate:</span>
              <strong className="text-purple-400 font-mono text-sm">2.5% on FOB Value ($2,125)</strong>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <h4 className="text-sm font-bold text-primary flex items-center gap-2">
            <ShieldCheck size={16} className="text-cyan-400" />
            <span>Destination Import Tariffs (Germany / EU)</span>
          </h4>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">EU GSP Preferential Tariff:</span>
              <strong className="text-emerald-400 font-mono">0.0% (MFN Free)</strong>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">German Import VAT (Food Grade):</span>
              <strong className="text-primary font-mono">7.0% (Reduced Foodstuff Rate)</strong>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-surface/60 border border-subtle">
              <span className="text-muted">Anti-Dumping / Countervailing Duty:</span>
              <strong className="text-emerald-400 font-mono">0.0% (None)</strong>
            </div>
          </div>
        </Card>
      </div>

      {/* Verified RAG Legal Citation */}
      <CitationCard
        authority="DGFT & CBIC"
        reference="ITC(HS) 2023 Schedule 2 / Item 1892"
        title="Customs Tariff Classification of Freeze-Dried Moringa Leaf Preparations"
        excerpt="Edible botanical powders derived from Moringa Oleifera leaves without therapeutic claims or chemical additives classify under sub-heading 0910.99.19 with 0% export tariff and 2.5% RoDTEP rebate benefit."
        relevanceScore={0.98}
        url="https://www.dgft.gov.in"
      />
    </div>
  );
};
