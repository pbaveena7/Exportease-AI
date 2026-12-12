import React from 'react';
import { 
  CheckCircle2, Download, Eye, FileText, Share2, Plus, ArrowRight,
  MoreHorizontal, Sparkles, MessageSquare, ListTodo, Calendar, Play, Search, ChevronRight
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { cn } from '@/utils/cn';

export const DocumentProcedurePage: React.FC = () => {
  return (
    <div className="p-4 md:p-8 w-full max-w-none mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <span className="hover:text-indigo-600 cursor-pointer">My Exports</span>
            <ChevronRightIcon />
            <span className="hover:text-indigo-600 cursor-pointer">EXP-1245</span>
            <ChevronRightIcon />
            <span className="text-slate-800">Document Procedure</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            Export #EXP-1245 — Document Procedure
            <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold text-[10px] px-2 py-0.5">Active</Badge>
          </h1>
          <div className="flex items-center gap-6 mt-2 text-sm">
            <span className="text-slate-600 font-medium">Product: <span className="text-slate-800">Handcrafted Brass Lamp</span></span>
            <span className="text-slate-600 font-medium">HS Code: <span className="text-slate-800">9405.50</span></span>
            <span className="text-slate-600 font-medium">Destination: <span className="text-slate-800">United States</span></span>
            <span className="text-slate-600 font-medium">Buyer: <span className="text-slate-800">ABC Global Imports</span></span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <Button variant="outline" className="text-slate-700 border-slate-300 h-10 px-4">
            <FileText size={16} className="mr-2" /> Export Summary
          </Button>
          <Button variant="primary" className="bg-indigo-600 hover:bg-indigo-700 h-10 px-4 shadow-sm shadow-indigo-500/20">
            <Plus size={16} className="mr-2" /> Generate Document
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 pt-4">
        
        {/* Left Column (Main Flow) - Spans 8 cols */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Progress Banner */}
          <Card className="p-6 border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8 bg-white overflow-hidden relative animate-fade-in-up" style={{ animationDelay: '50ms' }}>
            <div className="absolute right-[-100px] top-[-50px] opacity-5 pointer-events-none">
              <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            
            <div className="flex flex-col items-center justify-center min-w-[140px] border-r border-slate-100 pr-8">
               <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Overall Progress</div>
               <div className="text-4xl font-extrabold text-indigo-700">72%</div>
               <div className="text-[10px] font-medium text-slate-500 mt-1">13 of 18 steps completed</div>
            </div>
            
            <div className="flex-1 w-full overflow-x-auto no-scrollbar py-2">
              <div className="flex items-center min-w-[500px]">
                <StepItem label="Documents" status="completed" count="13/18" isFirst />
                <StepConnector status="completed" />
                <StepItem label="Compliance" status="completed" />
                <StepConnector status="completed" />
                <StepItem label="Verification" status="current" />
                <StepConnector status="pending" />
                <StepItem label="Shipment" status="pending" />
                <StepConnector status="pending" />
                <StepItem label="Delivery" status="pending" isLast />
              </div>
            </div>
          </Card>

          {/* Procedure Steps List */}
          <div className="flex flex-col gap-4 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">Document Procedure Steps</h3>
              <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200">
                <button className="px-3 py-1.5 text-xs font-semibold bg-white text-indigo-700 shadow-sm rounded-md">List View</button>
                <button className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700">Timeline View</button>
              </div>
            </div>

            <Card className="border-slate-200 shadow-sm p-0 overflow-hidden">
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-medium text-xs">
                      <th className="py-3 px-4 w-16 text-center">Step</th>
                      <th className="py-3 px-4">Document</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Created On</th>
                      <th className="py-3 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { num: 1, doc: 'Commercial Invoice', status: 'Completed', date: '20 Aug 2025' },
                      { num: 2, doc: 'Packing List', status: 'Completed', date: '20 Aug 2025' },
                      { num: 3, doc: 'Certificate of Origin', status: 'Completed', date: '21 Aug 2025' },
                      { num: 4, doc: 'Export Declaration', status: 'Completed', date: '21 Aug 2025' },
                      { num: 5, doc: 'Shipping Bill / Export General Manifest', status: 'Completed', date: '21 Aug 2025' },
                      { num: 6, doc: 'Letter of Credit (LC) / Payment Proof', status: 'Completed', date: '22 Aug 2025' },
                      { num: 7, doc: 'Bill of Lading / Airway Bill', status: 'Completed', date: '22 Aug 2025' },
                    ].map((row) => (
                      <tr key={row.num} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-slate-400 font-medium">{row.num}</span>
                            <CheckCircle2 size={16} className="text-emerald-500" />
                          </div>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-700">{row.doc}</td>
                        <td className="py-3 px-4"><span className="text-emerald-600 text-xs font-semibold">{row.status}</span></td>
                        <td className="py-3 px-4 text-xs text-slate-500">{row.date}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex justify-center gap-2">
                            <button className="text-slate-400 hover:text-indigo-600"><Eye size={16} /></button>
                            <button className="text-slate-400 hover:text-indigo-600"><Download size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    
                    {/* Active Row */}
                    <tr className="bg-indigo-50/40 relative">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600"></div>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-indigo-600 font-bold">{8}</span>
                          <div className="w-4 h-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin"></div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-indigo-900">Insurance Certificate</td>
                      <td className="py-3 px-4"><span className="text-indigo-600 text-xs font-semibold">In Progress</span></td>
                      <td className="py-3 px-4 text-xs text-slate-500">23 Aug 2025</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button className="text-slate-400 hover:text-indigo-600"><span className="text-[10px] font-bold px-2 py-1 rounded border border-slate-200 bg-white">Edit</span></button>
                          <button className="text-slate-400 hover:text-indigo-600"><MoreHorizontal size={16} /></button>
                        </div>
                      </td>
                    </tr>

                    {[
                      { num: 9, doc: 'Phytosanitary Certificate (If applicable)', status: 'In Progress', date: '-' },
                      { num: 10, doc: 'Fumigation Certificate (If applicable)', status: 'In Progress', date: '-' },
                      { num: 11, doc: 'Quality / Inspection Certificate', status: 'Pending', date: '-' },
                      { num: 12, doc: 'GSP Certificate (If applicable)', status: 'Pending', date: '-' },
                      { num: 13, doc: 'Certificate of Free Sale (if applicable)', status: 'Pending', date: '-' },
                      { num: 14, doc: 'Exporter Undertaking', status: 'Pending', date: '-' },
                      { num: 15, doc: 'No Objection Certificate (NOC)', status: 'Pending', date: '-' },
                      { num: 16, doc: 'Consular Invoice (If required)', status: 'Pending', date: '-' },
                      { num: 17, doc: 'Exchange Control Copy (ECC)', status: 'Pending', date: '-' },
                      { num: 18, doc: 'Other Bank / Customs Documents', status: 'Pending', date: '-' },
                    ].map((row) => (
                      <tr key={row.num} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-slate-400 font-medium">{row.num}</span>
                            {row.status === 'In Progress' ? (
                               <div className="w-4 h-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin"></div>
                            ) : (
                               <div className="w-4 h-4 rounded-full border-2 border-slate-200"></div>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-600">{row.doc}</td>
                        <td className="py-3 px-4">
                           <span className={cn("text-xs font-semibold", row.status === 'In Progress' ? 'text-indigo-600' : 'text-slate-400')}>{row.status}</span>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-400">{row.date}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex justify-center">
                            {row.status === 'Pending' && (
                              <button className="text-[10px] font-bold px-3 py-1 rounded bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">Start</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-2 ml-2">
              <div className="w-3 h-3 rounded-full border border-slate-300 flex items-center justify-center">i</div>
              Steps may vary based on product, destination country and export regulations.
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar Details) - Spans 4 cols */}
        <div className="xl:col-span-4 space-y-6 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          
          {/* Active Step Details */}
          <Card className="border-slate-200 shadow-sm p-5 relative overflow-hidden bg-white">
            <div className="absolute top-0 right-0 left-0 h-1 bg-indigo-600"></div>
            
            <div className="flex justify-between items-start mb-2 pt-2">
              <h3 className="text-lg font-bold text-slate-800">Step 8: Insurance Certificate</h3>
              <Badge className="bg-indigo-50 text-indigo-600 border-indigo-100 text-[10px]">In Progress</Badge>
            </div>
            <p className="text-xs text-slate-500 mb-6">Protects your shipment against loss or damage during transit.</p>
            
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">Progress</h4>
            <div className="flex items-center justify-between mb-8 px-2 relative">
               <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-slate-100 -z-10"></div>
               <div className="absolute left-6 right-[60%] top-1/2 -translate-y-1/2 h-0.5 bg-emerald-500 -z-10"></div>
               
               <div className="flex flex-col items-center gap-1">
                 <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center"><CheckCircle2 size={12}/></div>
                 <span className="text-[10px] font-medium text-slate-600">Generate</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-white text-indigo-600 flex items-center justify-center text-[10px] font-bold">2</div>
                 <span className="text-[10px] font-medium text-indigo-700">Review</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <div className="w-6 h-6 rounded-full border-2 border-slate-200 bg-white text-slate-400 flex items-center justify-center text-[10px] font-bold">3</div>
                 <span className="text-[10px] font-medium text-slate-500">Verify</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <div className="w-6 h-6 rounded-full border-2 border-slate-200 bg-white text-slate-400 flex items-center justify-center text-[10px] font-bold">4</div>
                 <span className="text-[10px] font-medium text-slate-500">Complete</span>
               </div>
            </div>

            <div className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold text-slate-800">Current Stage</span>
                <Badge className="bg-white border-indigo-200 text-indigo-600 text-[9px] px-1.5 py-0 h-4">Under Review</Badge>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our AI has generated the insurance certificate. Please review the details before final verification.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
              <h4 className="text-[11px] font-bold text-slate-800 mb-3">Document Details</h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500 font-medium">Policy Number</span>
                  <span className="text-slate-800 font-semibold text-right">INS-EXP-1245</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500 font-medium">Insurance Company</span>
                  <span className="text-slate-800 font-semibold text-right">Allianz Marine Insurance</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500 font-medium">Coverage Type</span>
                  <span className="text-slate-800 font-semibold text-right">All Risks</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500 font-medium">Coverage Amount</span>
                  <span className="text-slate-800 font-semibold text-right">₹4,80,000</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500 font-medium">Currency</span>
                  <span className="text-slate-800 font-semibold text-right">INR</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span className="text-slate-500 font-medium">Validity</span>
                  <span className="text-slate-800 font-semibold text-right">23 Aug 2025 - 22 Nov 2025</span>
                </div>
              </div>
            </div>

            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">Actions</h4>
            <div className="flex items-center gap-2 mb-8">
              <Button variant="outline" className="flex-1 text-[11px] h-9 border-indigo-200 text-indigo-700 hover:bg-indigo-50"><Eye size={12} className="mr-1.5"/> Preview Document</Button>
              <Button variant="outline" className="flex-1 text-[11px] h-9 border-slate-200 text-slate-600"><Play size={12} className="mr-1.5 transform rotate-90"/> Edit Details</Button>
            </div>
            
            <Button variant="primary" className="w-full bg-indigo-600 hover:bg-indigo-700 h-10 shadow-md">
              <CheckCircle2 size={16} className="mr-2"/> Verify & Complete
            </Button>

            {/* AI Assistant Callout */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h4 className="text-[11px] font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <Sparkles size={14} className="text-indigo-500"/> AI Assistant
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">
                The insurance certificate looks good. Please verify the coverage amount and validity dates before final approval.
              </p>
              <Button variant="outline" className="text-[10px] h-7 px-3 border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                <MessageSquare size={10} className="mr-1"/> Ask AI
              </Button>
            </div>
          </Card>

          {/* Quick Actions Panel */}
          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <Card className="border-slate-200 shadow-sm p-4">
               <h4 className="text-sm font-bold text-slate-800 mb-4">Quick Actions</h4>
               <div className="space-y-2">
                 <button className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-xs text-slate-700 font-medium group">
                   Download All Completed <Download size={14} className="text-slate-400 group-hover:text-indigo-600" />
                 </button>
                 <button className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-xs text-slate-700 font-medium group">
                   Share Documents <Share2 size={14} className="text-slate-400 group-hover:text-indigo-600" />
                 </button>
                 <button className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-xs text-slate-700 font-medium group">
                   Request Documents <FileText size={14} className="text-slate-400 group-hover:text-indigo-600" />
                 </button>
                 <button className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-xs text-slate-700 font-medium group">
                   Document Checklist <ListTodo size={14} className="text-slate-400 group-hover:text-indigo-600" />
                 </button>
               </div>
            </Card>
            
            <Card className="border-slate-200 shadow-sm p-4">
              <h4 className="text-sm font-bold text-slate-800 mb-2">Need Help?</h4>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">Talk to our export expert for document guidance.</p>
              <Button variant="outline" className="w-full text-xs h-9 border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100">
                <MessageSquare size={14} className="mr-1.5"/> Chat with Expert
              </Button>
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
};

// Sub-components for the progress banner
const StepItem = ({ label, status, count, isFirst, isLast }: { label: string, status: 'completed' | 'current' | 'pending', count?: string, isFirst?: boolean, isLast?: boolean }) => (
  <div className="flex flex-col items-center gap-2 relative z-10">
    <div className={cn(
      "w-12 h-12 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-all",
      status === 'completed' ? "bg-emerald-500 text-white" :
      status === 'current' ? "bg-indigo-600 text-white shadow-indigo-200 shadow-lg scale-110" :
      "bg-slate-100 text-slate-400"
    )}>
      {status === 'completed' ? <CheckCircle2 size={20} /> :
       status === 'current' ? <Search size={20} /> :
       isLast ? <ListTodo size={20}/> : <FileText size={20} />}
    </div>
    <div className="text-center w-24">
      <div className={cn("text-[11px] font-bold", status === 'current' ? 'text-indigo-700' : 'text-slate-700')}>{label}</div>
      {status === 'completed' && count && <div className="text-[9px] text-emerald-600 font-bold">{count}</div>}
      {status === 'completed' && !count && <div className="text-[9px] text-emerald-600 font-medium">Completed</div>}
      {status === 'current' && <div className="text-[9px] text-indigo-600 font-bold">In Progress</div>}
      {status === 'pending' && <div className="text-[9px] text-slate-400 font-medium">Pending</div>}
    </div>
  </div>
);

const StepConnector = ({ status }: { status: 'completed' | 'pending' }) => (
  <div className="flex-1 min-w-[40px] h-1 bg-slate-100 mx-[-10px] relative z-0 flex items-center">
    <div className={cn("h-full transition-all duration-1000", status === 'completed' ? "bg-emerald-500 w-full" : "w-0")}></div>
    {status === 'completed' && <ChevronRight size={14} className="text-emerald-500 absolute right-[-7px] bg-white rounded-full" />}
    {status === 'pending' && <ChevronRight size={14} className="text-slate-300 absolute right-[-7px] bg-white rounded-full" />}
  </div>
);

const ChevronRightIcon = () => <ChevronRight size={14} className="text-slate-400" />;
