import React from 'react';
import { 
  MessageSquare, Settings, Paperclip, Mic, Send, ChevronRight, 
  Search, Plus, CheckCircle2, Copy, FileText, Globe, Scale, Users, LayoutDashboard, Binary, LineChart,
  ShieldCheck, Star, Volume2, Share2, CheckCheck, ThumbsUp, ThumbsDown, Link, RefreshCw
} from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { cn } from '@/utils/cn';

export const AiConsultantPage: React.FC = () => {
  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden w-full max-w-none animate-in fade-in duration-500">
      
      {/* Left Pane - Chat History */}
      <div className="w-72 border-r border-slate-200 bg-slate-50 flex flex-col flex-shrink-0 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800 text-sm">Chat History</h2>
            <Button variant="primary" className="bg-indigo-600 text-white text-xs py-1.5 px-3 h-auto">
              <Plus size={14} className="mr-1" /> New Chat
            </Button>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-slate-100 border-none rounded-lg pl-9 pr-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Today</div>
            <div className="space-y-1">
              <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-100 cursor-pointer">
                <div className="text-sm font-semibold text-indigo-700">Documents required to export handicrafts to UAE</div>
              </div>
              <div className="p-2.5 rounded-lg hover:bg-slate-200/50 cursor-pointer text-slate-600 transition-colors">
                <div className="text-sm font-medium">HS Code for brass decorative lamp</div>
              </div>
              <div className="p-2.5 rounded-lg hover:bg-slate-200/50 cursor-pointer text-slate-600 transition-colors">
                <div className="text-sm font-medium">Export policy for USA</div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Yesterday</div>
            <div className="space-y-1">
              <div className="p-2.5 rounded-lg hover:bg-slate-200/50 cursor-pointer text-slate-600 transition-colors">
                <div className="text-sm font-medium">How to get Certificate of Origin?</div>
              </div>
              <div className="p-2.5 rounded-lg hover:bg-slate-200/50 cursor-pointer text-slate-600 transition-colors">
                <div className="text-sm font-medium">Find buyers for organic spices</div>
              </div>
              <div className="p-2.5 rounded-lg hover:bg-slate-200/50 cursor-pointer text-slate-600 transition-colors">
                <div className="text-sm font-medium">Import duty for cotton fabric in EU</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-white">
          <Button variant="outline" className="w-full text-xs border-slate-200 text-slate-600">
            View All Conversations
          </Button>
          <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-slate-400">
            <ShieldCheck size={12} /> Your conversations are secured.
          </div>
        </div>
      </div>

      {/* Center Pane - Chat Interface */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        
        {/* Top Stats Row */}
        <div className="grid grid-cols-4 border-b border-slate-200 p-4 gap-4 bg-slate-50/50">
          <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600"><MessageSquare size={18} /></div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Conversations</div>
              <div className="text-xl font-bold text-slate-800 leading-none">128 <span className="text-[10px] text-emerald-600 font-medium">↑ 24%</span></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600"><CheckCircle2 size={18} /></div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Queries Resolved</div>
              <div className="text-xl font-bold text-slate-800 leading-none">94% <span className="text-[10px] text-emerald-600 font-medium">↑ 16%</span></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><Clock size={18} /></div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Avg. Response</div>
              <div className="text-xl font-bold text-slate-800 leading-none">2.8s <span className="text-[10px] text-emerald-600 font-medium">↓ 0.6s</span></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600"><Star size={18} /></div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Satisfaction</div>
              <div className="text-xl font-bold text-slate-800 leading-none">4.8 / 5</div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white relative">
          {/* Header area in chat */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center p-0.5">
                 <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                   <span className="text-xl">🤖</span>
                 </div>
               </div>
               <div>
                 <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                   ExportEase AI <Badge variant="outline" className="bg-purple-50 text-purple-600 border-purple-200 text-[9px] px-1.5 py-0 h-4">AI</Badge>
                 </div>
                 <div className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Online
                 </div>
               </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" className="text-slate-400 hover:text-slate-600 p-2"><Volume2 size={16}/></Button>
              <Button variant="outline" className="text-slate-600 text-xs h-8"><Share2 size={14} className="mr-1.5"/> Share</Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-4 max-w-3xl mx-auto w-full">
            
            {/* AI Greeting */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xl shrink-0">🤖</div>
              <div className="flex flex-col gap-1 items-start max-w-[85%]">
                <div className="bg-slate-100 text-slate-700 px-4 py-3 rounded-2xl rounded-tl-none text-sm">
                  👋 Hello Usha! I'm your AI Export Consultant. How can I help you with your export journey today?
                </div>
                <span className="text-[10px] text-slate-400 ml-1">10:30 AM</span>
              </div>
            </div>

            {/* User Message */}
            <div className="flex items-start gap-3 flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shrink-0">
                <img src="https://ui-avatars.com/api/?name=Usha+B&background=4f46e5&color=fff" alt="User" />
              </div>
              <div className="flex flex-col gap-1 items-end max-w-[85%]">
                <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl rounded-tr-none text-sm shadow-sm">
                  What documents are required to export handicrafts to UAE?
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-slate-400">10:31 AM</span>
                  <CheckCheck size={12} className="text-blue-500" />
                </div>
              </div>
            </div>

            {/* AI Response */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xl shrink-0">🤖</div>
              <div className="flex flex-col gap-1 items-start max-w-[95%]">
                <div className="bg-slate-100 text-slate-700 px-5 py-4 rounded-2xl rounded-tl-none text-sm leading-relaxed">
                  <p className="mb-3">To export handicrafts from India to UAE, you generally need the following documents. Requirements may vary depending on the product type and importer's specific needs.</p>
                  <ol className="list-decimal pl-4 space-y-2 mb-4">
                    <li><strong>Commercial Invoice</strong> - Contains exporter & importer details, product description, HS code, quantity, price, and terms.</li>
                    <li><strong>Packing List</strong> - Details of packages, dimensions, weight, and packing type.</li>
                    <li><strong>Certificate of Origin</strong> - Issued by Chamber of Commerce to certify goods are of Indian origin.</li>
                    <li><strong>Bill of Lading / Airway Bill</strong> - Proof of shipment by sea or air.</li>
                    <li><strong>Export Declaration Form (EDF)</strong> - Submitted to customs for export clearance.</li>
                    <li><strong>Shipping Bill</strong> - Generated on ICEGATE for customs clearance.</li>
                    <li><strong>Insurance Certificate (if applicable)</strong> - To protect goods during transit.</li>
                    <li><strong>Any other documents</strong> - Such as Fumigation Certificate, Phytosanitary Certificate, or special approvals depending on the product.</li>
                  </ol>
                  <p>Would you like me to generate a checklist or a sample format for any of these?</p>
                </div>
                <div className="flex items-center gap-4 mt-1 ml-1 w-full">
                  <div className="flex gap-2">
                    <button className="p-1 text-slate-400 hover:text-indigo-600"><ThumbsUp size={14}/></button>
                    <button className="p-1 text-slate-400 hover:text-red-600"><ThumbsDown size={14}/></button>
                    <button className="p-1 text-slate-400 hover:text-slate-600 ml-2"><Copy size={14}/></button>
                  </div>
                  <div className="flex items-center gap-3 ml-auto">
                    <span className="text-[10px] text-slate-500 font-medium bg-white px-2 py-1 rounded-md border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50"><Link size={10} className="inline mr-1"/> Sources (5) </span>
                    <Button variant="outline" className="text-[10px] h-6 px-2 text-indigo-600 border-indigo-200 bg-indigo-50 hover:bg-indigo-100"><RefreshCw size={10} className="mr-1"/> Regenerate</Button>
                  </div>
                </div>
              </div>
            </div>

             {/* User Message 2 */}
            <div className="flex items-start gap-3 flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shrink-0">
                <img src="https://ui-avatars.com/api/?name=Usha+B&background=4f46e5&color=fff" alt="User" />
              </div>
              <div className="flex flex-col gap-1 items-end max-w-[85%]">
                <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl rounded-tr-none text-sm shadow-sm">
                  Yes, generate a checklist.
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-slate-400">10:33 AM</span>
                  <CheckCheck size={12} className="text-blue-500" />
                </div>
              </div>
            </div>

            {/* AI Typing Indicator */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-xl shrink-0">🤖</div>
              <div className="flex flex-col gap-1 items-start">
                <div className="bg-slate-100 text-slate-700 px-4 py-3 rounded-2xl rounded-tl-none text-sm flex items-center gap-2">
                  Sure! Preparing your checklist <span className="flex gap-1 items-center h-4"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span><span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span><span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span></span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto">
            {/* Context Pills */}
            <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
              <Button variant="outline" className="rounded-full text-[11px] h-7 px-3 border-indigo-100 text-indigo-700 bg-indigo-50/50">Generate checklist</Button>
              <Button variant="outline" className="rounded-full text-[11px] h-7 px-3 border-slate-200 text-slate-600">Create document template</Button>
              <Button variant="outline" className="rounded-full text-[11px] h-7 px-3 border-slate-200 text-slate-600">Import duty for handicrafts in UAE</Button>
              <Button variant="outline" className="rounded-full text-[11px] h-7 px-3 border-slate-200 text-slate-600">Find buyers in UAE</Button>
            </div>
            
            {/* Input Box */}
            <div className="relative border border-slate-200 rounded-xl overflow-hidden shadow-sm focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all bg-white">
              <textarea 
                className="w-full bg-transparent border-none resize-none p-4 pr-24 text-sm focus:outline-none min-h-[60px] max-h-[120px] custom-scrollbar text-slate-700 placeholder:text-slate-400"
                placeholder="Ask anything about exports..."
                rows={1}
              ></textarea>
              <div className="absolute right-2 bottom-2 flex items-center gap-1">
                <Button variant="ghost" className="p-2 text-slate-400 hover:text-indigo-600 h-8 w-8 rounded-lg"><Paperclip size={18}/></Button>
                <Button variant="ghost" className="p-2 text-slate-400 hover:text-indigo-600 h-8 w-8 rounded-lg"><Mic size={18}/></Button>
                <Button variant="primary" className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white h-8 w-8 rounded-lg ml-1"><Send size={16}/></Button>
              </div>
            </div>
            
            {/* Footer Toolbar */}
            <div className="flex items-center justify-between mt-3 px-1">
              <div className="flex gap-3">
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1 cursor-pointer hover:text-indigo-600"><Search size={12}/> Find HS Code</span>
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1 cursor-pointer hover:text-indigo-600"><LineChart size={12}/> Market Insights</span>
                <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1 cursor-pointer hover:text-indigo-600"><Users size={12}/> Buyer Matching</span>
              </div>
              <div className="text-[9px] text-slate-400">AI responses may not be 100% accurate. Please verify important information.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Pane - Context & Tools */}
      <div className="w-80 border-l border-slate-200 bg-slate-50 overflow-y-auto custom-scrollbar p-5 space-y-6 flex-shrink-0 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
        
        {/* Active Context */}
        <Card className="p-4 border-indigo-100 bg-indigo-50/30 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
            <span className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer">Edit</span>
          </div>
          <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            Export Context <Badge className="bg-emerald-100 text-emerald-700 border-none text-[9px] px-1.5 py-0 h-4">Active</Badge>
          </h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between border-b border-indigo-100/50 pb-2">
              <span className="text-slate-500 font-medium">Product</span>
              <span className="text-slate-800 font-semibold text-right">Handcrafted Brass Lamp</span>
            </div>
            <div className="flex justify-between border-b border-indigo-100/50 pb-2">
              <span className="text-slate-500 font-medium">HS Code</span>
              <span className="text-slate-800 font-semibold text-right">9405.50</span>
            </div>
            <div className="flex justify-between border-b border-indigo-100/50 pb-2">
              <span className="text-slate-500 font-medium">Destination</span>
              <span className="text-slate-800 font-semibold text-right">United Arab Emirates</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-slate-500 font-medium">Export ID</span>
              <span className="text-slate-800 font-semibold text-right">EXP-1245</span>
            </div>
          </div>
          <div className="mt-3 flex items-start gap-1.5 text-[9px] text-indigo-600/80 bg-indigo-50 p-2 rounded border border-indigo-100">
             <div className="mt-0.5"><ShieldCheck size={10}/></div>
             Context helps AI provide highly personalized and accurate answers for this specific shipment.
          </div>
        </Card>

        {/* AI Capabilities */}
        <div>
          <div className="flex justify-between items-center mb-3">
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Assistant Tools</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'HS Code Finder', desc: 'Find correct codes', icon: Binary, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Doc Generator', desc: 'Auto-fill templates', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Compliance Check', desc: 'Verify regulations', icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Market Insights', desc: 'Trends & duties', icon: Globe, color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((tool, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-lg p-2.5 hover:shadow-md transition-shadow cursor-pointer flex flex-col gap-1.5">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${tool.bg} ${tool.color}`}>
                  <tool.icon size={12} />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-800">{tool.label}</div>
                  <div className="text-[9px] text-slate-500 leading-tight">{tool.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Prompts */}
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Suggested Prompts</h3>
          <div className="space-y-2">
            {[
              "What is the import duty for handicrafts in UAE?",
              "Find buyers for brass handicrafts in Germany",
              "What are the packaging requirements?",
              "Explain UAE customs clearance process"
            ].map((prompt, i) => (
              <div key={i} className="text-xs text-indigo-700 bg-white border border-slate-200 rounded-lg p-2.5 hover:bg-indigo-50 hover:border-indigo-200 cursor-pointer transition-colors flex items-center gap-2 group">
                <span className="text-indigo-400 group-hover:text-indigo-600 transition-colors">&rarr;</span>
                <span className="leading-snug">{prompt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Promo Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
            <span className="text-8xl">🤖</span>
          </div>
          <h4 className="text-sm font-bold mb-1 relative z-10">ExportEase AI Pro</h4>
          <p className="text-[10px] text-indigo-200 mb-3 relative z-10 leading-relaxed max-w-[80%]">
            Trained on global trade regulations, live market data, and export best practices.
          </p>
          <Button variant="primary" className="bg-white text-indigo-700 hover:bg-slate-50 text-xs py-1.5 px-4 h-auto relative z-10">
            Learn More
          </Button>
        </div>

      </div>

    </div>
  );
};
