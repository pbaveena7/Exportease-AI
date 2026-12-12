import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button, Input, Select, Textarea, Card, Badge } from '@/components/ui';

export const AnalysisWizardPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [productData, setProductData] = useState({
    name: 'Organic Certified Moringa Leaf Powder',
    composition: '100% Moringa Oleifera Leaf (Freeze-Dried)',
    category: 'Botanical Extracts / Dietary Supplement',
    incoterm: 'CIF',
    port: 'Hamburg (DEHAM)',
    valueUSD: 85000,
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Stepper Header */}
      <div className="flex items-center justify-between border-b border-subtle pb-4">
        <div>
          <h2 className="text-xl font-bold text-primary">5-Step Export Analysis Wizard</h2>
          <p className="text-xs text-muted">Configure parameters to trigger autonomous multi-agent trade verification.</p>
        </div>
        <Badge variant="agent">Step {step} of 5</Badge>
      </div>

      {/* Stepper Dots */}
      <div className="grid grid-cols-5 gap-2">
        {['Product', 'Route', 'Standards', 'Commercial', 'Synthesize'].map((label, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-xl border text-center text-xs font-semibold ${
              step === idx + 1
                ? 'bg-brand-600/20 border-brand-500 text-brand-300'
                : step > idx + 1
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                : 'bg-surface-elevated/40 border-subtle text-muted'
            }`}
          >
            <div className="text-[10px] uppercase">{`0${idx + 1}`}</div>
            <div className="truncate">{label}</div>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card className="p-6 space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-primary">Step 1: Product Definition & Composition</h4>
            <Input
              label="Product Commercial Title"
              value={productData.name}
              onChange={(e) => setProductData({ ...productData, name: e.target.value })}
              required
            />
            <Textarea
              label="Material & Chemical Composition"
              value={productData.composition}
              onChange={(e) => setProductData({ ...productData, composition: e.target.value })}
              hint="Specify raw materials, botanical names, moisture levels, mesh size..."
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-primary">Step 2: Destination Port & Logistics Mode</h4>
            <Input
              label="Destination Port of Discharge"
              value={productData.port}
              onChange={(e) => setProductData({ ...productData, port: e.target.value })}
            />
            <Select
              label="Transport Mode"
              options={[
                { value: 'ocean_fcl', label: 'Ocean Freight — 1 x 20ft Dry Container (FCL)' },
                { value: 'ocean_lcl', label: 'Ocean Freight — Less than Container Load (LCL)' },
                { value: 'air', label: 'Air Cargo Express' },
              ]}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-primary">Step 3: Quality & Market Certifications</h4>
            <div className="space-y-2 text-xs">
              {[
                'EU Organic Certification (Reg. EU 2018/848) via APEDA Tracenet',
                'German LUCID Packaging Register (VerpackG Dual System)',
                'NABL Multi-Residue Pesticide & Ethylene Oxide (ETO) Lab Assay',
                'ISO 22000 / FSSC 22000 Food Safety System',
              ].map((cert, i) => (
                <label key={i} className="flex items-center gap-3 p-3 rounded-xl bg-surface/60 border border-subtle cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded bg-surface-hover border-medium text-brand-600" />
                  <span className="text-primary">{cert}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-primary">Step 4: Commercial Terms & Value</h4>
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Incoterms 2020"
                value={productData.incoterm}
                onChange={(e) => setProductData({ ...productData, incoterm: e.target.value })}
                options={[
                  { value: 'CIF', label: 'CIF — Cost, Insurance & Freight' },
                  { value: 'FOB', label: 'FOB — Free on Board' },
                  { value: 'DDP', label: 'DDP — Delivered Duty Paid' },
                ]}
              />
              <Input
                label="Total Shipment Value (USD)"
                type="number"
                value={productData.valueUSD}
                onChange={(e) => setProductData({ ...productData, valueUSD: Number(e.target.value) })}
              />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4 text-center py-6">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mx-auto">
              <Sparkles size={28} />
            </div>
            <h4 className="text-base font-bold text-primary">Ready to Trigger Multi-Agent Pipeline</h4>
            <p className="text-xs text-muted max-w-md mx-auto">
              6 specialized AI agents will now execute 8-digit HS classification, DGFT policy verification,
              sanctions screening, and customs document generation.
            </p>
          </div>
        )}
      </Card>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          leftIcon={<ArrowLeft size={16} />}
        >
          Previous Step
        </Button>

        {step < 5 ? (
          <Button
            variant="primary"
            onClick={() => setStep((s) => Math.min(5, s + 1))}
            rightIcon={<ArrowRight size={16} />}
          >
            Next Step
          </Button>
        ) : (
          <Button
            variant="agent"
            size="lg"
            onClick={() => navigate(`/projects/${projectId}/agents`)}
            rightIcon={<Sparkles size={16} />}
          >
            Execute Live Agent Trace
          </Button>
        )}
      </div>
    </div>
  );
};
