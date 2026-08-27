import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Hash, Search, Sparkles, Image as ImageIcon, Mic,
  CheckCircle2, ArrowRight, BookOpen, Layers, ShieldCheck,
  FileText, ExternalLink
} from 'lucide-react';
import {
  Button, Card, CardHeader, Badge, Input, Tabs, useToast, ConfidenceBadge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Progress
} from '../components/ui';
import PageHeader from '../components/shared/PageHeader';
import { useEvidence } from '../context/EvidenceContext';
import { HS_CLASSIFICATION } from '../data/agentSyntheticData';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';

export default function HSCodeFinder() {
  const navigate = useNavigate();
  const toast = useToast();
  const { openEvidence } = useEvidence();

  const [searchTab, setSearchTab] = useState('text');
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = () => {
    if (!query) return;
    setIsSearching(true);
    toast.ai('Classifying Product', 'Analyzing global customs chapters and legal notes...');
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
      toast.success('Classification Complete', 'Optimal HS Code identified.');
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-16">
      <PageHeader
        title="AG-02: HS Classification Agent"
        subtitle="Determines exact 6-to-8 digit Harmonized System tariff codes with legal chapter notes."
        icon={Hash}
        breadcrumb={['ExportEase', 'Agents', 'HS Classification']}
        badge={<Badge variant="primary" size="sm" dot pulse>Live Agent Active</Badge>}
        actions={
          <Button variant="primary" size="sm" icon={Sparkles} onClick={handleSearch} loading={isSearching}>
            {showResults ? 'Re-Classify' : 'Classify'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Search & Alternatives */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-primary border-b border-base pb-3">Intelligent HS Search</h3>
            
            <Tabs
              tabs={[
                { id: 'text', label: 'Text Search', icon: Search },
                { id: 'image', label: 'Image', icon: ImageIcon },
              ]}
              activeTab={searchTab}
              onChange={setSearchTab}
              variant="default"
            />

            <div className="space-y-3">
              <Input
                placeholder="Describe your product in detail..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                rightElement={
                  <button className="text-muted hover:text-primary">
                    <Mic size={16} />
                  </button>
                }
              />
              <Button variant="primary" size="sm" fullWidth icon={Search} onClick={handleSearch} loading={isSearching}>
                {showResults ? 'Re-Classify' : 'Classify'}
              </Button>
            </div>
          </Card>

          {showResults && (
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-200">Alternative Classifications</h3>
              <div className="space-y-3">
                {HS_CLASSIFICATION.hsAlternatives.map((alt, i) => (
                  <div key={i} className={`p-3 rounded-xl border ${alt.selected ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700/50 bg-slate-800/30'} cursor-pointer hover:border-indigo-400 transition-colors`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`font-mono font-bold text-sm ${alt.selected ? 'text-indigo-400' : 'text-slate-300'}`}>{alt.code}</span>
                      <Badge variant={alt.selected ? 'primary' : 'outline'} size="xs">{alt.confidence}% Match</Badge>
                    </div>
                    <p className={`text-xs ${alt.selected ? 'text-slate-300' : 'text-slate-400'}`}>{alt.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Right Column: Classification Results */}
        <div className="lg:col-span-8 space-y-5">
          {!showResults && (
            <Card className="h-[400px] flex flex-col items-center justify-center p-8 text-center bg-slate-900/20 border-dashed border-2 border-slate-700/50">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mb-4">
                <Hash className="text-indigo-400 w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-slate-200 mb-2">Ready to Classify</h3>
              <p className="text-sm text-slate-400 max-w-sm">
                Enter your product name or description on the left and click "Classify" to get the optimal HS Code with tariff rates and trade agreements.
              </p>
            </Card>
          )}
          {showResults && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              
              {/* Primary Result Card */}
              <Card variant="ai" className="p-5">
                <div className="flex flex-col md:flex-row gap-5 items-start justify-between">
                  <div>
                    <Badge variant="success" size="xs" className="mb-2">Optimal Classification</Badge>
                    <h2 className="text-3xl font-mono font-black text-slate-100 tracking-tight mb-1">{HS_CLASSIFICATION.hsAlternatives[0].code}</h2>
                    <p className="text-sm font-semibold text-slate-300 mb-2">{HS_CLASSIFICATION.hsAlternatives[0].description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <BookOpen size={14} />
                      <span>Section XI, Chapter 62, Heading 05</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 min-w-[140px]">
                    <Button variant="outline" size="sm" icon={ShieldCheck} onClick={() => openEvidence({
                      title: 'CBIC ITC-HS Tariff 2025',
                      type: 'classification',
                      confidence: 98,
                      content: 'Woven cotton shirts are strictly classified under heading 62052000. Not subject to export quota or minimum export price restrictions.',
                      sourceUrl: 'https://www.cbic.gov.in'
                    })}>
                      View Legal Notes
                    </Button>
                  </div>
                </div>
              </Card>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {HS_CLASSIFICATION.kpis.map((kpi, idx) => (
                  <Card key={idx} className="p-3.5 space-y-1">
                    <span className="text-[10px] text-muted font-semibold block">{kpi.label}</span>
                    <span className="text-base font-extrabold block" style={{ color: kpi.color }}>
                      {kpi.value}{kpi.unit}
                    </span>
                    <span className="text-[10px] font-medium text-muted">{kpi.trend}</span>
                  </Card>
                ))}
              </div>

              {/* Visualizations */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {/* Tariff by Country Bar Chart */}
                <Card className="p-5">
                  <h4 className="text-sm font-bold text-slate-800 mb-1">Tariff Rates by Destination</h4>
                  <p className="text-xs text-slate-500 mb-4">Import duties for {HS_CLASSIFICATION.hsAlternatives[0].code}.</p>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={HS_CLASSIFICATION.tariffByCountry.slice(0,6)} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                        <XAxis type="number" unit="%" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                        <YAxis dataKey="country" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} width={70} />
                        <RechartsTooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
                        <Bar dataKey="tariff" name="Tariff Rate" fill="#F59E0B" radius={[0, 4, 4, 0]} barSize={20} label={{ position: 'right', fill: '#64748B', fontSize: 10, formatter: (val) => `${val}%` }} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Rules of Origin Table */}
                <Card className="overflow-hidden flex flex-col">
                  <CardHeader className="border-b border-base bg-surface-subtle py-3 px-4 shrink-0">
                    <h3 className="text-sm font-bold text-primary">Rules of Origin (ROO) Status</h3>
                  </CardHeader>
                  <div className="flex-1 overflow-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Agreement</TableHead>
                          <TableHead>Criterion</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {HS_CLASSIFICATION.rulesOfOrigin.slice(0,5).map((rule, idx) => (
                          <TableRow key={idx}>
                            <TableCell className="font-medium text-xs">{rule.country}</TableCell>
                            <TableCell className="text-xs text-muted">{rule.criterion}</TableCell>
                            <TableCell>
                              <Badge variant={rule.status === 'pass' ? 'success' : 'warning'} size="xs">
                                {rule.status === 'pass' ? 'Qualifies' : 'Review'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
              </div>

            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
