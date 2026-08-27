import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FolderKanban, Plus, Sparkles, ShieldCheck, FileText,
  AlertTriangle, ArrowRight, Building2, Globe, CheckCircle2,
  Clock, Activity, Bot, ChevronRight, Scale, Search,
  TrendingUp, Users, DollarSign, Award, Calendar, Truck,
  BarChart3, CheckSquare, Compass, Shield, ArrowUpRight,
  ExternalLink, Layers, Radio, PackageCheck
} from 'lucide-react';
import {
  Button, Card, CardHeader, Badge, Progress,
  ConfidenceBadge, RiskBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell
} from '../components/ui';
import { AgentTrace, NextBestAction } from '../components/intelligence';
import { PROJECTS_REGISTRY } from '../data/projectsData';
import { AI_AGENTS } from '../data/agentsData';
import { COMPANY } from '../data/dashboardData';
import { useEvidence } from '../context/EvidenceContext';
import { useAuth } from '../context/AuthContext';
import projectService from '../services/projectService';
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  staggerContainer,
  staggerItem,
  tableRowVariant,
  viewportOnce,
  EASE_OUT_EXPO,
} from '../components/animations';

export default function Dashboard() {
  const navigate = useNavigate();
  const { openEvidence } = useEvidence();
  const { user } = useAuth();

  const [greeting, setGreeting] = useState('Good morning');
  const [projectsList, setProjectsList] = useState(PROJECTS_REGISTRY);

  useEffect(() => {
    const h = new Date().getHours();
    if (h >= 12 && h < 17) setGreeting('Good afternoon');
    else if (h >= 17) setGreeting('Good evening');

    // Fetch projects from backend if available
    projectService.getProjects().then((projs) => {
      if (Array.isArray(projs) && projs.length > 0) {
        const mapped = projs.map((p, idx) => {
          const matchExisting = PROJECTS_REGISTRY.find(r => String(r.id) === String(p.id)) || PROJECTS_REGISTRY[idx % PROJECTS_REGISTRY.length];
          return {
            ...matchExisting,
            id: p.id || matchExisting.id,
            title: p.project_name || matchExisting.title,
            destinationCountry: p.destination_country || matchExisting.destinationCountry,
            progress: p.completion_percentage ? Math.round(p.completion_percentage) : matchExisting.progress,
            status: p.status || matchExisting.status,
          };
        });
        setProjectsList(mapped);
      }
    });
  }, []);

  const companyName = user?.companyName || COMPANY.name;
  const companyOrigin = user?.origin || COMPANY.origin;

  // Comprehensive Boxed Module Containers for All Functional App Pages
  const MODULE_CONTAINERS = [
    {
      id: 'hs-code',
      title: 'HS Code & Classification',
      category: 'Statutory Core',
      icon: Search,
      path: '/hs-code',
      badge: 'ITC-HS 2026',
      badgeVariant: 'primary',
      description: 'AI-assisted tariff determination & DGFT 8-digit schedule classification.',
      metric: '99.4% Accuracy',
      metricLabel: 'Confidence Score',
      stats: [
        { label: 'Active Codes', val: '6 Chapters' },
        { label: 'Avg Tariff', val: '0% – 4.2%' },
        { label: 'DGFT Match', val: 'Verified' }
      ],
      actionText: 'Search HS Codes',
      highlightColor: 'from-blue-500/10 to-indigo-500/10 border-blue-500/30'
    },
    {
      id: 'product-analysis',
      title: 'Product Export Feasibility',
      category: 'Market Readiness',
      icon: PackageCheck,
      path: '/product-analysis',
      badge: 'Readiness 92/100',
      badgeVariant: 'success',
      description: 'Technical barrier validation, packaging norms, and destination lab compliance.',
      metric: '3 SKUs Cleared',
      metricLabel: 'Export Verified',
      stats: [
        { label: 'Lab Reports', val: '4 Passed' },
        { label: 'RoHS / REACH', val: 'Compliant' },
        { label: 'Shelf-Life', val: '18 Months' }
      ],
      actionText: 'Analyze Product',
      highlightColor: 'from-cyan-500/10 to-blue-500/10 border-cyan-500/30'
    },
    {
      id: 'market-intelligence',
      title: 'Market Intelligence',
      category: 'Global Analytics',
      icon: Globe,
      path: '/market-intelligence',
      badge: 'CAGR +14.2%',
      badgeVariant: 'warning',
      description: 'Real-time global demand benchmarks, competitor pricing, and import volumes.',
      metric: '$4.2B TAM',
      metricLabel: 'Target Market Pool',
      stats: [
        { label: 'Top Market', val: 'Germany / EU' },
        { label: 'Price Premium', val: '+18.5%' },
        { label: 'Import Vol.', val: '9.8M Units' }
      ],
      actionText: 'Explore Markets',
      highlightColor: 'from-indigo-500/10 to-purple-500/10 border-indigo-500/30'
    },
    {
      id: 'buyer-discovery',
      title: 'Verified Buyer Discovery',
      category: 'Commercial',
      icon: Users,
      path: '/buyer-discovery',
      badge: '18 Verified Buyers',
      badgeVariant: 'success',
      description: 'Curated international importers with verified credit scores and direct RFQs.',
      metric: '94% Trust Avg',
      metricLabel: 'Credit Rating',
      stats: [
        { label: 'Active RFQs', val: '5 Received' },
        { label: 'Avg Order', val: '$85,000' },
        { label: 'Key Importers', val: 'Al Maya, Zalando' }
      ],
      actionText: 'Discover Buyers',
      highlightColor: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/30'
    },
    {
      id: 'document-procedure',
      title: 'Document Procedures & Checklist',
      category: 'Customs & Port EDI',
      icon: FileText,
      path: '/documents',
      badge: 'ICEGATE Ready',
      badgeVariant: 'primary',
      description: 'Step-by-step statutory customs filing: Shipping Bills, Invoices, B/L, & COO.',
      metric: '8 / 9 Validated',
      metricLabel: 'Documents Ready',
      stats: [
        { label: 'Shipping Bill', val: 'Filed (ICEGATE)' },
        { label: 'COO Status', val: 'REX Certified' },
        { label: 'Errors', val: '0 Found' }
      ],
      actionText: 'Manage Documents',
      highlightColor: 'from-blue-500/10 to-cyan-500/10 border-blue-500/30'
    },
    {
      id: 'compliance-center',
      title: 'Compliance & Certifications',
      category: 'Regulatory',
      icon: ShieldCheck,
      path: '/compliance',
      badge: '100% Passed',
      badgeVariant: 'success',
      description: 'DGFT, APEDA, FSSAI, CE Marking, and FDA official certificate verification.',
      metric: 'Zero Violations',
      metricLabel: 'Statutory Standing',
      stats: [
        { label: 'Certificates', val: '6 Active' },
        { label: 'Renewal', val: 'In 240 Days' },
        { label: 'Phytosanitary', val: 'Approved' }
      ],
      actionText: 'Open Compliance',
      highlightColor: 'from-teal-500/10 to-emerald-500/10 border-teal-500/30'
    },
    {
      id: 'export-roadmap',
      title: 'Export Roadmap & Milestones',
      category: 'Execution Pipeline',
      icon: Compass,
      path: '/export-roadmap',
      badge: 'Stage 3 of 5',
      badgeVariant: 'primary',
      description: 'End-to-end execution timeline from factory gate to port delivery & settlement.',
      metric: '68% Completed',
      metricLabel: 'Timeline Progress',
      stats: [
        { label: 'Next Milestone', val: 'Port Clearance' },
        { label: 'ETA Delivery', val: '14 Days' },
        { label: 'Stage Status', val: 'On Schedule' }
      ],
      actionText: 'View Roadmap',
      highlightColor: 'from-amber-500/10 to-orange-500/10 border-amber-500/30'
    },
    {
      id: 'currency-risk',
      title: 'Currency & Forex Risk',
      category: 'Financial Protection',
      icon: DollarSign,
      path: '/currency-risk',
      badge: 'USD Hedging Advised',
      badgeVariant: 'warning',
      description: 'Real-time FX rates, spot vs forward hedging, and INR profit protection models.',
      metric: '₹86.42 / USD',
      metricLabel: 'Spot Exchange Rate',
      stats: [
        { label: 'Exposure', val: '$240,000' },
        { label: 'Hedge Rate', val: '65% Covered' },
        { label: 'Margin Saved', val: '+3.4%' }
      ],
      actionText: 'Manage Forex Risk',
      highlightColor: 'from-amber-500/10 to-yellow-500/10 border-amber-500/30'
    },
    {
      id: 'trade-policies',
      title: 'Trade Policies & FTAs',
      category: 'Tariff Optimization',
      icon: Scale,
      path: '/trade-policies',
      badge: '0% CEPA Active',
      badgeVariant: 'success',
      description: 'India-UAE CEPA, India-Aus ECTA, and EU GSP duty optimization matrices.',
      metric: '₹4.8L Saved',
      metricLabel: 'Duty Concessions',
      stats: [
        { label: 'RoDTEP Rebate', val: '3.5% Claimed' },
        { label: 'Treaty Lane', val: 'India-UAE / EU' },
        { label: 'Duty Benefit', val: 'Max Tier' }
      ],
      actionText: 'Review Treaties',
      highlightColor: 'from-purple-500/10 to-pink-500/10 border-purple-500/30'
    },
    {
      id: 'shipment-tracking',
      title: 'Live Shipment & Logistics Flow',
      category: 'Supply Chain',
      icon: Truck,
      path: '/global-map',
      badge: '3 Consignments Live',
      badgeVariant: 'primary',
      description: 'Vessel AIS tracking, container statuses at JNPT, Rotterdam, and Dubai Jebel Ali.',
      metric: 'ETA 12 Days',
      metricLabel: 'Next Sea Arrival',
      stats: [
        { label: 'Carrier', val: 'Maersk Triple-E' },
        { label: 'Sea Lane', val: 'JNPT ➔ Rotterdam' },
        { label: 'Air Consignment', val: 'Delivered (DXB)' }
      ],
      actionText: 'Track Shipments',
      highlightColor: 'from-cyan-500/10 to-teal-500/10 border-cyan-500/30'
    },
    {
      id: 'demand-forecast',
      title: 'Demand Forecast & Revenue',
      category: 'Predictive Analytics',
      icon: TrendingUp,
      path: '/demand-forecast',
      badge: 'Q2 Surge +24%',
      badgeVariant: 'warning',
      description: 'Predictive seasonal volume models, quota planning, and revenue forecasting.',
      metric: '$580,000',
      metricLabel: 'Projected Q2 Target',
      stats: [
        { label: 'Realized To Date', val: '$165,000' },
        { label: 'Surge Season', val: 'Oct – Mar' },
        { label: 'Attainment', val: '86%' }
      ],
      actionText: 'View Forecast',
      highlightColor: 'from-emerald-500/10 to-cyan-500/10 border-emerald-500/30'
    },
    {
      id: 'verified-sources',
      title: 'Verified Regulatory Sources',
      category: 'Audit & Truth',
      icon: Award,
      path: '/verified-sources',
      badge: 'Govt. Official',
      badgeVariant: 'primary',
      description: 'Auditable legal citations from DGFT, CBIC ICEGATE, RBI FEMA, and WTO portals.',
      metric: '14 Connected',
      metricLabel: 'Official API Streams',
      stats: [
        { label: 'ICEGATE EDI', val: 'Live Sync' },
        { label: 'DGFT Notifications', val: 'Updated Today' },
        { label: 'Audit Trail', val: 'Immutable' }
      ],
      actionText: 'Inspect Sources',
      highlightColor: 'from-blue-500/10 to-indigo-500/10 border-blue-500/30'
    }
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* 1. Header & Quick Actions */}
      <motion.div
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={staggerItem}>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 font-semibold text-xs border border-blue-200 dark:border-blue-800">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              EXA Autonomous Operating System Active
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-primary)] tracking-tight">
            {greeting}, Exporter.
          </h1>
          <p className="text-xs text-muted mt-0.5">
            Enterprise Export Command Workspace for <strong className="text-secondary">{companyName}</strong> ({companyOrigin})
          </p>
        </motion.div>

        <motion.div className="flex items-center gap-2.5" variants={staggerItem}>
          <Button
            variant="secondary"
            size="sm"
            icon={Bot}
            onClick={() => navigate('/ai-consultant')}
          >
            AI Copilot
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => window.dispatchEvent(new CustomEvent('exportease:open-strategy'))}
          >
            + New Export Analysis
          </Button>
        </motion.div>
      </motion.div>

      {/* 2. Top KPI Metric Summary Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 w-full"
        variants={staggerContainer(0.09, 0.1)}
        initial="hidden"
        animate="visible"
      >
        {[
          {
            label: 'Active Export Projects',
            value: '3',
            badge: 'In Clearance',
            badgeClass: 'text-blue-700 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300',
            sub: 'Germany · UAE · USA Corridors',
            icon: FolderKanban
          },
          {
            label: 'Compliance Readiness',
            value: '94%',
            valueClass: 'text-emerald-600 dark:text-emerald-400',
            badge: 'Passed',
            badgeClass: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300',
            sub: 'DGFT & CEPA verified',
            icon: ShieldCheck
          },
          {
            label: 'Pending Documents',
            value: '1',
            badge: 'Quarantine Check',
            badgeClass: 'text-amber-800 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300',
            sub: 'Phytosanitary inspection at port',
            icon: FileText
          },
          {
            label: 'Forex Hedged Exposure',
            value: '65%',
            valueClass: 'text-blue-600 dark:text-blue-400',
            badge: 'Hedging Active',
            badgeClass: 'text-blue-800 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300',
            sub: '$240,000 forward contract',
            icon: DollarSign
          },
        ].map((kpi) => (
          <motion.div
            key={kpi.label}
            variants={staggerItem}
            whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
            whileTap={{ scale: 0.985 }}
          >
            <Card className="p-4 flex flex-col justify-between h-full border border-[var(--color-border-base)] shadow-xs">
              <div className="flex items-start justify-between">
                <span className="text-xs font-semibold text-muted">{kpi.label}</span>
                <div className="p-2 rounded-lg bg-[var(--color-surface-subtle)] text-[var(--color-primary)]">
                  <kpi.icon size={16} />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className={`text-2xl font-extrabold tabular-nums ${kpi.valueClass || 'text-[var(--color-primary)]'}`}>
                  {kpi.value}
                </span>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${kpi.badgeClass}`}>
                  {kpi.badge}
                </span>
              </div>
              <span className="text-[11px] text-muted mt-1.5">{kpi.sub}</span>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Next Best Action Callout */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.25 }}
      >
        <NextBestAction
          title="Review destination certification requirement for Germany consignment"
          description="Germany customs clearance requires Spices Board phytosanitary slip and REX statement to ensure 0% GSP preferential tariff at Hamburg port."
          urgency="High Priority"
          actionLabel="Review Requirement"
          onAction={() => navigate('/projects/turmeric-germany')}
          evidence={{
            authority: 'Spices Board & European Commission',
            document: 'EU Generalised Scheme of Preferences (GSP) & Phytosanitary Norms',
            section: 'Chapter 09 — Import Quality Criteria',
            verificationStatus: 'Officially Verified Source',
            confidence: 98,
            excerpt: 'Turmeric powder exported from Indian maritime terminals is granted 0% duty under EU GSP upon submission of REX registration and lab test cert.',
          }}
        />
      </motion.div>

      {/* 4. Complete Boxed Modular Container Grid for ALL App Pages */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[var(--color-primary)] tracking-tight flex items-center gap-2">
              <Layers size={18} className="text-blue-600" />
              Platform Command Modules
            </h2>
            <p className="text-xs text-muted">Complete operational suite across statutory compliance, commercial intelligence, and freight logistics</p>
          </div>
          <Badge variant="primary" size="xs" dot>12 Connected Modules</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MODULE_CONTAINERS.map((mod) => {
            const ModIcon = mod.icon;
            return (
              <motion.div
                key={mod.id}
                whileHover={{ y: -4, transition: { duration: 0.18, ease: 'easeOut' } }}
                whileTap={{ scale: 0.99 }}
                className="group cursor-pointer"
                onClick={() => navigate(mod.path)}
              >
                <Card className={`p-5 flex flex-col justify-between h-full relative overflow-hidden transition-all duration-200 hover:shadow-md border border-[var(--color-border-base)] bg-gradient-to-br ${mod.highlightColor}`}>
                  {/* Top Bar inside Card */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-border-base)] text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                          <ModIcon size={20} />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted block">
                            {mod.category}
                          </span>
                          <h3 className="text-sm font-bold text-[var(--color-primary)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {mod.title}
                          </h3>
                        </div>
                      </div>

                      <Badge variant={mod.badgeVariant} size="xs">
                        {mod.badge}
                      </Badge>
                    </div>

                    <p className="text-xs text-muted mt-3 leading-relaxed line-clamp-2">
                      {mod.description}
                    </p>

                    {/* Key Metric Highlight */}
                    <div className="mt-4 p-2.5 rounded-xl bg-[var(--color-surface-card)]/80 backdrop-blur-xs border border-[var(--color-border-base)] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-muted block">{mod.metricLabel}</span>
                        <span className="text-sm font-extrabold text-[var(--color-primary)]">{mod.metric}</span>
                      </div>
                      <div className="h-6 w-px bg-[var(--color-border-base)]" />
                      <div className="text-right">
                        <span className="text-[10px] text-muted block">Status</span>
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 size={12} /> Active
                        </span>
                      </div>
                    </div>

                    {/* Micro Stats Row */}
                    <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[var(--color-border-base)]/60 text-[11px]">
                      {mod.stats.map((st, i) => (
                        <div key={i} className="truncate">
                          <span className="text-[10px] text-muted block truncate">{st.label}</span>
                          <span className="font-semibold text-secondary truncate block">{st.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="mt-4 pt-3 border-t border-[var(--color-border-base)] flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <span>{mod.actionText}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 5. Active Export Projects Table */}
      <motion.div
        className="space-y-3"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-primary tracking-tight">Active Export Consignment Projects</h2>
            <p className="text-xs text-muted">Live statutory clearances, documentation integrity, and port risk metrics</p>
          </div>
          <Button variant="ghost" size="xs" iconRight={ChevronRight} onClick={() => navigate('/projects')}>
            View All Projects
          </Button>
        </div>

        <Table>
          <TableHeader>
            <tr>
              <TableHead>Product & Title</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead>Compliance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </tr>
          </TableHeader>
          <motion.tbody
            variants={staggerContainer(0.07, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {projectsList.map((p) => (
              <motion.tr
                key={p.id}
                variants={tableRowVariant}
                onClick={() => navigate(`/projects/${p.id}`)}
                className="border-b border-slate-100 dark:border-slate-800 hover:bg-surface-subtle/70 cursor-pointer transition-colors duration-150"
              >
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{p.flag}</span>
                    <div>
                      <p className="font-bold text-[var(--color-primary)] leading-tight">{p.title}</p>
                      <span className="text-[11px] font-mono text-muted">HS {p.hsCode}</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <span className="font-semibold text-[var(--color-primary)]">{p.destinationCountry}</span>
                  <span className="text-muted block text-[11px]">{p.destinationCity}</span>
                </TableCell>

                <TableCell className="w-36">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[var(--color-primary)]">{p.progress}%</span>
                    </div>
                    <Progress value={p.progress} size="xs" variant="blue" />
                  </div>
                </TableCell>

                <TableCell>
                  <RiskBadge level={p.riskLevel} score={p.riskScore} size="xs" />
                </TableCell>

                <TableCell>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">{p.complianceReadiness}%</span>
                </TableCell>

                <TableCell>
                  <span className="text-[var(--color-primary)] font-medium text-[11px] block">{p.status}</span>
                  <span className="text-muted text-[10px]">{p.updatedAt}</span>
                </TableCell>

                <TableCell className="text-right whitespace-nowrap">
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/projects/${p.id}`);
                    }}
                  >
                    Open Workspace →
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
          </motion.tbody>
        </Table>
      </motion.div>

      {/* 6. Live Multi-Agent AI Activity & Risk Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 7-Agent Live Pipeline Activity */}
        <motion.div
          className="lg:col-span-7 space-y-3"
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Bot size={16} className="text-blue-600" />
              Live Autonomous Multi-Agent Intelligence Network
            </h3>
            <Badge variant="primary" size="xs" dot pulse>Live Mesh</Badge>
          </div>

          <Card className="p-5 space-y-4 border border-[var(--color-border-base)]">
            <AgentTrace />
          </Card>
        </motion.div>

        {/* Right: Risk Overview Summary */}
        <motion.div
          className="lg:col-span-5 space-y-3"
          variants={fadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Shield size={16} className="text-emerald-600" />
              Composite Trade Risk Scorecard
            </h3>
            <Button variant="ghost" size="xs" onClick={() => navigate('/risk')}>
              Risk Center →
            </Button>
          </div>

          <Card className="p-5 space-y-3.5 border border-[var(--color-border-base)]">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--color-border-base)]">
              <span className="text-xs font-semibold text-muted">Overall Risk Index</span>
              <RiskBadge level="low" score={18} size="xs" />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted">Regulatory & Sanctions:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">0% Tariff / Cleared</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Document Discrepancy:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">0 Discrepancies</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Forex Exposure:</span>
                <span className="font-semibold text-amber-600 dark:text-amber-400">Hedging Advised</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Destination Port Flow:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Normal Transit</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--color-border-base)]">
              <Button
                variant="outline"
                size="xs"
                fullWidth
                onClick={() => navigate('/risk')}
              >
                Inspect Full Risk Scorecard
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
