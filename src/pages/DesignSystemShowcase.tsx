import React, { useState } from 'react';
import {
  Button,
  Input,
  Textarea,
  Select,
  Dropdown,
  Modal,
  Drawer,
  Card,
  Badge,
  Alert,
  Tooltip,
  Tabs,
  Progress,
  CircularProgress,
  Skeleton,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  EmptyState,
  ErrorState,
  StatusIndicator,
  CitationCard,
  ConfidenceBadge,
  RiskBadge,
  AgentStatus,
} from '@/components/ui';
import { Sparkles, Search, Download, Trash2, HelpCircle } from 'lucide-react';

export const DesignSystemShowcase: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [inputText, setInputText] = useState('');

  const sampleTabs = [
    { id: 'overview', label: 'Overview', badge: 4 },
    { id: 'compliance', label: 'Compliance & SCOMET' },
    { id: 'tariffs', label: 'Customs Tariffs' },
    { id: 'documents', label: 'Export Documents', disabled: false },
  ];

  const dropdownItems = [
    { id: 'view', label: 'Inspect Subagent Log', onClick: () => {} },
    { id: 'export', label: 'Download JSON Summary', onClick: () => {} },
    { id: 'delete', label: 'Clear Active Trace', danger: true, onClick: () => {} },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <div className="border-b border-subtle pb-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="agent" dot pulse>
            Design System v1.0
          </Badge>
          <span className="text-muted">•</span>
          <span className="text-xs text-muted font-mono">EXPORTease UI Component Library</span>
        </div>
        <h1 className="text-3xl font-extrabold text-primary">
          Design System & Component Showcase
        </h1>
        <p className="text-muted text-sm mt-1 max-w-2xl">
          Unified design language communicating AI Intelligence, Cross-Border Trade Compliance,
          and MSME Business Analytics.
        </p>
      </div>

      {/* 1. Buttons & Triggers */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">1. Buttons & Interaction Triggers</h3>
          <p className="text-xs text-muted">Variants for primary actions, secondary workflows, and agent execution.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary Action</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger" leftIcon={<Trash2 size={16} />}>
            Delete Draft
          </Button>
          <Button variant="agent" leftIcon={<Sparkles size={16} />}>
            Run AI Multi-Agent Pipeline
          </Button>
          <Button variant="primary" isLoading>
            Synthesizing
          </Button>
          <Button variant="secondary" leftIcon={<Download size={16} />}>
            Download PDF
          </Button>
          <Tooltip content="Tooltip showing helpful context">
            <Button variant="ghost" size="icon">
              <HelpCircle size={18} />
            </Button>
          </Tooltip>
        </div>
      </section>

      {/* 2. Form Controls */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">2. Form Controls & Inputs</h3>
          <p className="text-xs text-muted">High-density accessible inputs with icons, labels, and error states.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input
            label="Product Title"
            placeholder="e.g. Organic Moringa Leaf Powder"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            hint="Input clear botanical or commercial description"
            required
          />
          <Input
            label="Search HS Code"
            placeholder="Search 8-digit tariff lines..."
            leftIcon={<Search size={16} />}
            defaultValue="0910.99.19"
          />
          <Select
            label="Incoterms 2020"
            options={[
              { value: 'CIF', label: 'CIF — Cost, Insurance and Freight (Hamburg Port)' },
              { value: 'FOB', label: 'FOB — Free on Board (Nhava Sheva Port)' },
              { value: 'DDP', label: 'DDP — Delivered Duty Paid' },
            ]}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Textarea
            label="Product Chemical & Material Composition"
            placeholder="Specify raw materials, botanical origin, processing method (e.g. freeze-drying, cold-pressed)..."
            defaultValue="100% Pure Organic Moringa Oleifera leaf powder, moisture content < 6%, mesh size 80."
          />
          <div className="flex flex-col justify-between p-4 rounded-xl border border-subtle bg-surface/60">
            <div>
              <h5 className="text-sm font-bold text-primary mb-1">Interactive Action Trigger</h5>
              <p className="text-xs text-muted mb-4">
                Test modal and drawer dialog components with glassmorphism backdrops.
              </p>
            </div>
            <div className="flex gap-3">
              <Button size="sm" variant="secondary" onClick={() => setIsModalOpen(true)}>
                Open Dialog Modal
              </Button>
              <Button size="sm" variant="outline" onClick={() => setIsDrawerOpen(true)}>
                Open Side Drawer
              </Button>
              <Dropdown
                trigger={<Button size="sm" variant="ghost">More Options ▼</Button>}
                items={dropdownItems}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Badges, Indicators & AI Metadata */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">3. Badges, Status Indicators & AI Telemetry</h3>
          <p className="text-xs text-muted">Rich domain indicators for trade compliance, risk radar, and AI confidence.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="primary">Policy: Free</Badge>
          <Badge variant="success">DGFT Verified</Badge>
          <Badge variant="warning">SPS Quarantine Hold</Badge>
          <Badge variant="danger">Restricted Good</Badge>
          <Badge variant="info">RoDTEP 2.5%</Badge>
          <Badge variant="agent" dot pulse>
            Live Agent Trace
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <ConfidenceBadge score={98.4} />
          <ConfidenceBadge score={74.2} />
          <RiskBadge level="Low" score={18} />
          <RiskBadge level="Medium" score={42} />
          <RiskBadge level="High" score={78} />
          <StatusIndicator status="running" label="ORCHESTRATING" />
          <StatusIndicator status="verified" label="WCO SYNCED" />
        </div>
      </section>

      {/* 4. Feedback & Alerts */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">4. Alerts & Notifications</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Alert variant="agent" title="Autonomous Multi-Agent Synthesis Complete">
            All 5 subagents resolved the trade classification for <strong>Organic Moringa Powder</strong> into Germany. 8-digit HS Code locked at <strong>0910.99.19</strong>.
          </Alert>
          <Alert variant="warning" title="Shipping Route Disruption Alert">
            Red Sea transit bypass via Cape of Good Hope adds ~10-12 transit days for Europe-bound vessels. Plan 15 days buffer for Port of Hamburg arrival.
          </Alert>
        </div>
      </section>

      {/* 5. AI Agent Cards & RAG Citations */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">5. Multi-Agent Nodes & Verified RAG Citations</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AgentStatus
            name="TariffX Classifier"
            role="HS Tariff Classifier Subagent"
            avatar="🔍"
            status="running"
            model="Gemini 1.5 Flash (ITC-HS Specialized)"
            currentAction="Executing GRI 1 & 6 legal rule matching on Chapter 09"
            latencyMs={380}
            tokensProcessed={3280}
          />
          <CitationCard
            authority="DGFT"
            reference="ITC(HS) Schedule 2 / Item 1892"
            title="Foreign Trade Policy 2023–2028: Agricultural Botanicals"
            excerpt="Export of dried organic botanical extracts and herbal preparations under Chapter 09 is FREE subject to APEDA phytosanitary testing and NPOP organic trace standards."
            relevanceScore={0.96}
            url="https://www.dgft.gov.in"
          />
        </div>
      </section>

      {/* 6. Progress Gauges & Tabs */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">6. Navigation Tabs & Progress Metrics</h3>
        </div>
        <Tabs tabs={sampleTabs} activeTab={activeTab} onChange={setActiveTab} variant="pills" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center pt-2">
          <Card className="p-5 flex items-center justify-between">
            <div>
              <h5 className="text-sm font-bold text-primary">Export Readiness</h5>
              <p className="text-xs text-muted">German Market Dossier</p>
            </div>
            <CircularProgress value={94} variant="agent" label="Readiness" />
          </Card>
          <Card className="p-5 col-span-2 space-y-4">
            <Progress value={100} label="Phase 1: Compliance & HS Codes" showValue variant="success" />
            <Progress value={75} label="Phase 2: EU TRACES COI Certification" showValue variant="primary" />
            <Progress value={20} label="Phase 3: Logistics & Customs LEO" showValue variant="warning" />
          </Card>
        </div>
      </section>

      {/* 7. Data Tables */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">7. Data Tables & Record Presentation</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Type</TableHead>
              <TableHead>Issuing Authority</TableHead>
              <TableHead>Target Deadline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-semibold text-primary">Commercial Invoice (CI/2026/089)</TableCell>
              <TableCell>Vedic Pure Botanicals</TableCell>
              <TableCell className="font-mono">Prior to Shipping Bill</TableCell>
              <TableCell><Badge variant="success">Verified</Badge></TableCell>
              <TableCell className="text-right"><Button size="sm" variant="ghost">Preview</Button></TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold text-primary">EU TRACES Certificate of Inspection</TableCell>
              <TableCell>APEDA Tracenet / EIC</TableCell>
              <TableCell className="font-mono">Prior to Hamburg Arrival</TableCell>
              <TableCell><Badge variant="warning">In Progress</Badge></TableCell>
              <TableCell className="text-right"><Button size="sm" variant="ghost">Upload</Button></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      {/* 8. Skeletons & Empty States */}
      <section className="space-y-4">
        <div className="border-b border-subtle pb-2">
          <h3 className="text-lg font-bold text-primary">8. Skeletons, Empty & Error States</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-5 space-y-3">
            <h5 className="text-xs font-bold text-muted">Loading Skeleton Preview</h5>
            <Skeleton variant="circle" />
            <Skeleton variant="text" count={2} />
            <Skeleton variant="rect" />
          </Card>
          <EmptyState
            title="No Export Projects Found"
            description="Create your first cross-border export analysis to trigger the multi-agent compliance pipeline."
            actionLabel="Start New Analysis"
            onAction={() => {}}
          />
          <ErrorState
            title="FastAPI Gateway Connection Timeout"
            message="Unable to reach SET 3 backend on http://localhost:8000/api/v1. Ensure backend service is running."
            onRetry={() => {}}
          />
        </div>
      </section>

      {/* Interactive Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="8-Digit HS Classification Breakdown"
        description="Verified against ITC(HS) 2023 Schedule 2 Export Policy"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>
              Confirm HS Code
            </Button>
          </>
        }
      >
        <div className="space-y-4 text-xs text-secondary">
          <div className="p-3 bg-surface rounded-xl border border-subtle font-mono">
            <div className="text-brand-400 font-bold text-base">HS 0910.99.19</div>
            <div className="text-muted mt-1">Other Herbal extracts and powders (edible botanicals)</div>
          </div>
          <p>
            General Rules of Interpretation (GRI 1) classification based on natural botanical state without chemical additives. Eligible for <strong>2.5% RoDTEP export remission benefits</strong>.
          </p>
        </div>
      </Modal>

      {/* Interactive Drawer Demo */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Live Subagent Trace Details"
        description="Telemetry feed from TariffX Classifier"
        size="md"
      >
        <div className="space-y-4">
          <AgentStatus
            name="TariffX Classifier"
            role="HS Tariff Classifier Subagent"
            avatar="🔍"
            status="running"
            model="Gemini 1.5 Flash"
            currentAction="Executing GRI 1 & 6 legal rule matching"
            latencyMs={380}
            tokensProcessed={3280}
          />
          <div className="space-y-2">
            <h6 className="text-xs font-bold text-secondary">Tool Invocations</h6>
            <div className="p-3 bg-surface rounded-xl border border-subtle font-mono text-[11px] text-purple-300">
              dgft_itc_hs_lookup(product="Organic Moringa Leaf Powder", country="Germany")
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
