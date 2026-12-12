import React, { useEffect } from 'react';
import { Sparkles, Plus, PackageSearch, FileText, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';
import { useProjectStore } from '@/stores/projectStore';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { ExportProjectsTable } from '@/components/dashboard/ExportProjectsTable';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { RiskOverview } from '@/components/dashboard/RiskOverview';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { NextBestAction } from '@/components/dashboard/NextBestAction';
import { LiveEvidenceFeed } from '@/components/dashboard/LiveEvidenceFeed';
import { AiConfidence } from '@/components/dashboard/AiConfidence';
import { AnalysisSummary } from '@/components/dashboard/AnalysisSummary';

export const DashboardPage: React.FC = () => {
  const { profile } = useAuthStore();
  const { fetchProjects } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return (
    <div className="p-4 md:p-8 w-full max-w-none mx-auto space-y-6">
      
      {/* Header Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-fade-in-up" style={{ animationDelay: '50ms', opacity: 0, animationFillMode: 'forwards' }}>
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-indigo-950 flex items-center justify-center border border-indigo-800 shadow-glow">
              <Sparkles size={16} className="text-indigo-400" />
            </div>
            <span className="text-xs font-bold tracking-widest text-slate-500 uppercase">EXPORT</span><span className="text-xs font-bold text-slate-700 uppercase">ease AI</span>
            <Badge variant="outline" className="border-indigo-200 text-indigo-700 bg-indigo-50 text-[10px] uppercase font-bold tracking-wider">AI-Powered Export Intelligence for MSMEs</Badge>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mt-4">
            Good morning, {profile?.company_name || 'Anita'} <span className="animate-float inline-block">👋</span>
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Here's your export intelligence overview
          </p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 whitespace-nowrap">
            <Plus size={16} className="mr-2" /> New Export Analysis
          </Button>
        </div>
      </div>

      {/* Main Grid Scaffold */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 pt-2">
        
        {/* Left Column (Main Content) - Spans 8 cols */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 animate-fade-in-up" style={{ animationDelay: '100ms', opacity: 0, animationFillMode: 'forwards' }}>
            <MetricCard 
              title="Active Projects"
              value="08"
              trend={{ value: 14, label: 'vs last month', isPositive: true }}
              icon={<PackageSearch size={14} />}
            />

            <MetricCard 
              title="Compliance Readiness"
              value="92%"
              trend={{ value: 6.2, label: 'vs last month', isPositive: true }}
            >
              <div className="w-8 h-8 rounded-full border-2 border-blue-500/30 border-t-blue-600" />
            </MetricCard>

            <MetricCard 
              title="Documents Ready"
              value="74%"
              subtitle={<>14 of 19 <span className="font-normal text-slate-400">documents ready</span></>}
              icon={<FileText size={14} />}
              iconBgColor="bg-emerald-50"
              iconColor="text-emerald-600"
            />

            <MetricCard 
              title="High Risk Projects"
              value="02"
              subtitle="Review required"
              icon={<AlertTriangle size={14} />}
              iconBgColor="bg-red-50"
              iconColor="text-red-500"
            />

            <MetricCard 
              title="Pending Actions"
              value="12"
              subtitle={<span className="text-amber-600/80">Requires your attention</span>}
              icon={<Clock size={14} />}
              iconBgColor="bg-white"
              iconColor="text-amber-500"
              className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100"
              titleColor="text-amber-700"
              valueColor="text-amber-600"
            />
          </div>

          {/* Table & Activity Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up" style={{ animationDelay: '150ms', opacity: 0, animationFillMode: 'forwards' }}>
            <Card className="p-6 border-slate-200 shadow-sm col-span-1 min-h-[400px] flex flex-col">
              <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
                Export Projects Overview
                <span className="text-xs font-medium text-blue-600 hover:underline cursor-pointer">View all projects &rarr;</span>
              </h3>
              <ExportProjectsTable />
            </Card>

            <Card className="p-6 border-slate-200 shadow-sm col-span-1 min-h-[400px] flex flex-col">
              <h3 className="text-sm font-bold text-slate-800 mb-6 flex items-center justify-between">
                Recent AI Activity
                <span className="text-xs font-medium text-blue-600 hover:underline cursor-pointer">View all activity &rarr;</span>
              </h3>
              <RecentActivity />
            </Card>
          </div>

          {/* Risk Overview & Quick Actions Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '200ms', opacity: 0, animationFillMode: 'forwards' }}>
            <Card className="p-6 border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 mb-4">Risk Overview</h3>
              <RiskOverview />
            </Card>

            <Card className="p-6 border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-800 mb-4">Quick Actions</h3>
              <QuickActions />
            </Card>

            <Card className="p-6 border-slate-200 shadow-sm flex flex-col">
              <h3 className="text-sm font-bold text-slate-800 mb-4">Next Best Action</h3>
              <NextBestAction />
            </Card>
          </div>

        </div>

        {/* Right Column (Live Evidence Feed) - Spans 4 cols */}
        <div className="xl:col-span-4 animate-fade-in-up" style={{ animationDelay: '250ms', opacity: 0, animationFillMode: 'forwards' }}>
          <Card className="h-full border-slate-200 shadow-sm p-0 flex flex-col overflow-hidden bg-slate-50/50">
            
            {/* Split Header for the Sidebar */}
            <div className="grid grid-cols-2 border-b border-slate-200 bg-white">
              <div className="p-4 border-r border-slate-200">
                <h3 className="text-sm font-bold text-slate-800">Live Evidence Feed</h3>
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">Real-time execution of AI agents for your export analysis</p>
              </div>
              <div className="p-4 flex items-center justify-center">
                <h3 className="text-sm font-bold text-slate-800 text-center">AI Confidence</h3>
              </div>
            </div>

            <div className="grid grid-cols-2 flex-1">
              {/* Evidence Feed Area */}
              <div className="p-4 border-r border-slate-200 bg-white">
                <LiveEvidenceFeed />
              </div>
              
              {/* Confidence Chart & Summary Area */}
              <div className="p-4 bg-white flex flex-col">
                <AiConfidence />
                <div className="mt-auto pt-8">
                  <AnalysisSummary />
                </div>
              </div>
            </div>

          </Card>
        </div>

      </div>
    </div>
  );
};
