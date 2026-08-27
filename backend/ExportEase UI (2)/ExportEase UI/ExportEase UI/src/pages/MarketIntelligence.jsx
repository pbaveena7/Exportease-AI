import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe, TrendingUp, Search, BarChart3, ArrowRight, Activity, Map, PieChart, Users, Sparkles
} from 'lucide-react';
import {
  Button, Card, CardHeader, Badge, Input, Select, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Progress, useToast
} from '../components/ui';
import PageHeader from '../components/shared/PageHeader';
import { MARKET_INTEL } from '../data/agentSyntheticData';
import { useEvidence } from '../context/EvidenceContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart as RechartsPie, Pie, Cell
} from 'recharts';

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#6366F1', '#8B5CF6'];

export default function MarketIntelligence() {
  const toast = useToast();
  const { openEvidence } = useEvidence();

  // Interactive form state
  const [productName, setProductName] = useState('');
  const [hsCode, setHsCode] = useState('');
  const [originCountry, setOriginCountry] = useState('India');
  const [isScanning, setIsScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    toast.ai('Scanning Global Markets', 'Evaluating trade lanes, buyer activity, and logistics transit times...');
    setTimeout(() => {
      setIsScanning(false);
      setScanDone(true);
      toast.success('Scan Complete', 'Top 5 markets recommended for your product.');
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-16">
      <PageHeader
        title="AG-05: Market Intelligence Agent"
        subtitle="Evaluates global trade lane demand, buyer procurement patterns, and logistics transit times."
        icon={Globe}
        breadcrumb={['ExportEase', 'Agents', 'Market Intelligence']}
        badge={<Badge variant="primary" size="sm" dot pulse>Live Agent Active</Badge>}
        actions={
          <Button variant="primary" size="sm" icon={Search} onClick={handleScan} loading={isScanning}>
            {scanDone ? 'Re-Scan Markets' : 'Scan Global Markets'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Left Column: Input Form */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="p-5 space-y-4">
            <div className="border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">Market Scan Parameters</h3>
              <p className="text-xs text-[var(--text-muted)]">Enter product details to discover the best global markets</p>
            </div>

            <div className="space-y-3 text-xs">
              <Input
                label="Product Name"
                placeholder="e.g., Organic Cotton Kurta"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
              <Input
                label="HS Code"
                placeholder="e.g., 6204.42"
                value={hsCode}
                onChange={(e) => setHsCode(e.target.value)}
              />
              <Select
                label="Country of Origin"
                value={originCountry}
                onChange={(e) => setOriginCountry(e.target.value)}
                options={[
                  { value: 'India', label: '🇮🇳 India' },
                  { value: 'Bangladesh', label: '🇧🇩 Bangladesh' },
                  { value: 'Vietnam', label: '🇻🇳 Vietnam' },
                  { value: 'China', label: '🇨🇳 China' },
                ]}
              />
              <Button
                variant="primary"
                size="sm"
                fullWidth
                icon={Search}
                loading={isScanning}
                onClick={handleScan}
              >
                {scanDone ? 'Update Market Scan' : 'Scan Global Markets'}
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-8 space-y-5">

          {!scanDone && (
            <Card className="h-[400px] flex flex-col items-center justify-center p-8 text-center bg-slate-900/20 border-dashed border-2 border-slate-700/50">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                <Globe className="text-blue-400 w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-slate-200 mb-2">Ready to Scan Global Markets</h3>
              <p className="text-sm text-slate-400 max-w-sm">
                Enter your product name, HS code, and country of origin, then click "Scan Global Markets" to discover the top 5 international markets with demand data, tariff rates, and active buyers.
              </p>
            </Card>
          )}

          {scanDone && (
            <>
              {/* KPI Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {MARKET_INTEL.kpis.map((kpi, idx) => (
                  <Card key={idx} className="p-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted font-medium">{kpi.label}</span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-xl font-bold" style={{ color: kpi.color }}>{kpi.value}</span>
                        <span className="text-xs font-semibold" style={{ color: kpi.color }}>{kpi.unit}</span>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] font-medium text-muted bg-surface-subtle px-2 py-1 rounded-full">{kpi.trend}</span>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Demand Trend Chart */}
              <Card className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-[var(--text-primary)] mb-1">Global Import Demand Trend (12 Months)</h4>
                    <p className="text-xs text-[var(--text-muted)]">Search volume and import activity for your HS Code.</p>
                  </div>
                  <Button variant="outline" size="xs" onClick={() => openEvidence({
                        title: 'UN Comtrade Database',
                        type: 'market',
                        confidence: 91,
                        content: 'Demand for organic cotton apparel in UAE and DACH region grew 18.4% YoY with premium wholesale pricing at ₹2,100–₹2,800/unit.',
                        sourceUrl: 'https://comtradeplus.un.org'
                  })}>View UN Data</Button>
                </div>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MARKET_INTEL.demandTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorUAE" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorGER" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#c8d8f0' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#c8d8f0' }} />
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)', fontSize: '12px', background: '#0e1534', color: '#f0f6ff' }} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px', color: '#c8d8f0' }} />
                      <Area type="monotone" dataKey="UAE" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorUAE)" />
                      <Area type="monotone" dataKey="Germany" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorGER)" />
                      <Area type="monotone" dataKey="USA" stroke="#F59E0B" strokeWidth={2} fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Top Markets Table */}
              <Card className="overflow-hidden">
                 <CardHeader className="border-b border-base bg-surface-subtle py-3 px-4">
                    <h3 className="text-sm font-bold text-primary">Top 5 Recommended Markets</h3>
                </CardHeader>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Market</TableHead>
                        <TableHead>Match Score</TableHead>
                        <TableHead>TAM</TableHead>
                        <TableHead>Tariff</TableHead>
                        <TableHead>Transit</TableHead>
                        <TableHead className="text-right">Active Buyers</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MARKET_INTEL.countryScores.slice(0, 5).map((country, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium text-xs text-primary">
                            <div className="flex items-center gap-2">
                               <span className="text-lg">{country.flag}</span>
                               {country.country}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={country.score > 90 ? 'success' : 'primary'} size="xs">
                              {country.score}% Match
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-muted">${country.tam}M</TableCell>
                          <TableCell className="text-xs text-muted">{country.tariff}</TableCell>
                          <TableCell className="text-xs text-muted">{country.transit}</TableCell>
                          <TableCell className="text-xs font-bold text-emerald-600 text-right">{country.buyers}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>

              {/* Buyer Procurement Mix */}
              <Card className="p-5">
                <h4 className="text-sm font-bold text-[var(--text-primary)] mb-1">Buyer Procurement Mix</h4>
                <p className="text-xs text-[var(--text-muted)] mb-4">Segment breakdown of active importers.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPie>
                        <Pie data={MARKET_INTEL.buyerProcurement} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="percentage" stroke="none">
                          {MARKET_INTEL.buyerProcurement.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', fontSize: '12px', background: '#0e1534', color: '#f0f6ff' }} />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2">
                    {MARKET_INTEL.buyerProcurement.map((entry, index) => (
                      <div key={index} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                          <span className="text-[var(--text-secondary)]">{entry.segment}</span>
                        </div>
                        <span className="font-bold text-[var(--text-primary)]">{entry.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
