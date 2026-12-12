import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Globe2, FileCheck } from 'lucide-react';
import { Card, Badge, Alert, Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui';

export const ComplianceReportPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-subtle pb-4">
        <div>
          <h2 className="text-xl font-bold text-primary flex items-center gap-2">
            <span>Export Regulatory Compliance & Sanctions Report</span>
            <Badge variant="success">100% Passed</Badge>
          </h2>
          <p className="text-xs text-muted mt-1">
            Automated screening against DGFT Export Policy, SCOMET Dual-Use, and 5 International Sanctions Watchlists.
          </p>
        </div>
      </div>

      {/* Screening Status Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-emerald-950/20 border-emerald-500/30">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1">
            <CheckCircle2 size={16} />
            <span>Export Policy Status</span>
          </div>
          <div className="text-lg font-black text-primary">FREE TO EXPORT</div>
          <div className="text-[11px] text-muted mt-1">ITC(HS) Schedule 2 Item 1892</div>
        </Card>

        <Card className="p-4 bg-emerald-950/20 border-emerald-500/30">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1">
            <ShieldCheck size={16} />
            <span>SCOMET Dual-Use Check</span>
          </div>
          <div className="text-lg font-black text-primary">NON-DUAL USE</div>
          <div className="text-[11px] text-muted mt-1">Appendix 3 Cross-Reference Cleared</div>
        </Card>

        <Card className="p-4 bg-emerald-950/20 border-emerald-500/30">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1">
            <Globe2 size={16} />
            <span>Sanctions Watchlists</span>
          </div>
          <div className="text-lg font-black text-primary">0 MATCHES (CLEAN)</div>
          <div className="text-[11px] text-muted mt-1">OFAC, UN, EU & DGFT DEL Screened</div>
        </Card>
      </div>

      {/* Destination Rules Matrix */}
      <Card className="p-6 space-y-4">
        <h4 className="text-sm font-bold text-primary flex items-center gap-2">
          <FileCheck size={16} className="text-brand-400" />
          <span>Destination Country Import Requirements (Germany / EU)</span>
        </h4>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Regulatory Framework</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Mandatory Requirement</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-semibold text-primary">EU Organic Reg. (EU) 2018/848</TableCell>
              <TableCell><Badge variant="primary" size="sm">SPS</Badge></TableCell>
              <TableCell>Electronic Certificate of Inspection (COI) on TRACES-NT portal by APEDA body</TableCell>
              <TableCell><Badge variant="success">Compliant</Badge></TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold text-primary">Pesticide MRLs & ETO Limits</TableCell>
              <TableCell><Badge variant="primary" size="sm">SPS</Badge></TableCell>
              <TableCell>Ethylene Oxide (ETO) &lt; 0.05 mg/kg. NABL test certificate required</TableCell>
              <TableCell><Badge variant="success">Compliant</Badge></TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-semibold text-primary">German Packaging Act (VerpackG)</TableCell>
              <TableCell><Badge variant="warning" size="sm">Technical</Badge></TableCell>
              <TableCell>LUCID registry registration & Dual System recycling licensing contract</TableCell>
              <TableCell><Badge variant="warning">In Progress</Badge></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};
