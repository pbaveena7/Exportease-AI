import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight, Ship, Globe2, Sparkles, Box } from 'lucide-react';
import { Button, Card, Badge, CircularProgress } from '@/components/ui';
import { useProjectStore } from '@/stores/projectStore';
import { formatUSD } from '@/utils/formatters';

export const ProjectsListPage: React.FC = () => {
  const { projects } = useProjectStore();

  const mockList = projects.length > 0 ? projects : [
    {
      id: 'proj-101',
      title: 'German Market Entry: 10 MT Organic Moringa Leaf Powder',
      destination_country: 'Germany',
      destination_port: 'Hamburg (DEHAM)',
      shipping_mode: 'Ocean FCL' as const,
      incoterm: 'CIF' as const,
      shipment_value_usd: 85000,
      readiness_score: 94,
      status: 'ready_to_ship' as const,
      target_dispatch_date: '2026-09-15',
    },
    {
      id: 'proj-102',
      title: 'High-Curcumin Organic Turmeric to Dubai (UAE CEPA)',
      destination_country: 'United Arab Emirates',
      destination_port: 'Jebel Ali (AEJEA)',
      shipping_mode: 'Ocean FCL' as const,
      incoterm: 'FOB' as const,
      shipment_value_usd: 56000,
      readiness_score: 88,
      status: 'compliant' as const,
      target_dispatch_date: '2026-09-30',
    },
    {
      id: 'proj-103',
      title: 'Air Cargo Trial: Alleppey Bold Cardamom to London',
      destination_country: 'United Kingdom',
      destination_port: 'London Heathrow (LHR)',
      shipping_mode: 'Air Cargo' as const,
      incoterm: 'CIP' as const,
      shipment_value_usd: 28800,
      readiness_score: 68,
      status: 'requires_action' as const,
      target_dispatch_date: '2026-10-05',
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Premium Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-subtle pb-6 animate-fade-in-up">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-3 shadow-[0_0_15px_-3px_rgba(99,102,241,0.2)]">
            <Sparkles size={14} /> Active Portfolio
          </div>
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
            Export Projects
          </h1>
          <p className="text-sm text-slate-400 mt-2 max-w-xl">
            Monitor target destinations, autonomous compliance pipelines, and manage trade documentation all in one place.
          </p>
        </div>
        <Link to="/projects/new">
          <Button variant="agent" leftIcon={<Plus size={16} />} className="shadow-[0_0_30px_-5px_rgba(99,102,241,0.5)]">
            Create Project
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockList.map((p, index) => (
          <Card 
            key={p.id} 
            className="group relative overflow-hidden p-6 space-y-5 bg-slate-900/60 backdrop-blur-xl border-slate-700/50 hover:border-indigo-500/50 transition-all duration-500 animate-fade-in-up"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            {/* Ambient hover glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-indigo-500/0 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-start justify-between relative z-10">
              <div>
                <Badge variant="primary" className="bg-slate-800 border-slate-700 text-slate-200">
                  <Globe2 size={12} className="mr-1 inline-block text-indigo-400" />
                  {p.destination_country}
                </Badge>
                <div className="text-[11px] text-slate-500 font-mono mt-2 flex items-center gap-1.5">
                  <Ship size={12} className="text-slate-400" /> {p.destination_port}
                </div>
              </div>
              <div className="relative">
                <CircularProgress
                  value={p.readiness_score}
                  size={52}
                  strokeWidth={4}
                  variant={p.readiness_score > 90 ? 'success' : p.readiness_score > 80 ? 'agent' : 'warning'}
                  showPercentage={false}
                />
                <div className="absolute inset-0 flex items-center justify-center font-bold text-xs text-white">
                  {p.readiness_score}%
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <h4 className="font-bold text-base text-slate-200 line-clamp-2 leading-tight group-hover:text-white transition-colors">{p.title}</h4>
            </div>

            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-800/80 relative z-10">
              <div className="flex flex-col">
                <span className="text-slate-500 uppercase tracking-wider text-[9px] mb-0.5">Shipment Value</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">{formatUSD(p.shipment_value_usd)}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-slate-500 uppercase tracking-wider text-[9px] mb-0.5">Logistics</span>
                <span className="text-slate-300 font-medium flex items-center gap-1">
                  <Box size={10} className="text-indigo-400" /> {p.incoterm} • {p.shipping_mode}
                </span>
              </div>
            </div>

            <div className="pt-2 relative z-10">
              <Link to={`/projects/${p.id}`}>
                <Button size="sm" variant="outline" className="w-full bg-slate-900 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white border-slate-700 text-slate-300 transition-all duration-300" rightIcon={<ArrowRight size={14} />}>
                  Open Intelligence Suite
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
