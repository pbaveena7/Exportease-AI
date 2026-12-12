import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, Globe2, Ship, Building2, Languages, Sparkles, 
  ArrowRight, ArrowLeft, CheckCircle2, ChevronRight, Check
} from 'lucide-react';
import { Button, Input, Select, Card, Alert, Textarea } from '@/components/ui';
import { useProjectStore } from '@/stores/projectStore';
import { useProfileStore } from '@/stores/profileStore';

// Wizard State Types
interface WizardState {
  product_name: string;
  product_description: string;
  destination_country: string;
  destination_port: string;
  shipment_value_usd: number;
  quantity_units: number;
  incoterm: string;
  shipping_mode: string;
  target_dispatch_date: string;
  preferred_language: string;
}

const STEPS = [
  { id: 1, title: 'Product', icon: Package },
  { id: 2, title: 'Destination', icon: Globe2 },
  { id: 3, title: 'Commercials', icon: Ship },
  { id: 4, title: 'MSME Profile', icon: Building2 },
  { id: 5, title: 'Language', icon: Languages },
  { id: 6, title: 'Confirm', icon: Sparkles },
];

export const NewProjectPage: React.FC = () => {
  const navigate = useNavigate();
  const { addProject } = useProjectStore();
  const { profile } = useProfileStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<WizardState>({
    product_name: 'Organic Moringa Leaf Powder',
    product_description: '100% pure organic moringa leaf powder, packed in 25kg bulk kraft paper bags with inner food-grade liner. Moisture content <8%.',
    destination_country: 'Germany',
    destination_port: 'Hamburg',
    shipment_value_usd: 45000,
    quantity_units: 5000,
    incoterm: 'CIF',
    shipping_mode: 'Ocean FCL',
    target_dispatch_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    preferred_language: 'English',
  });

  const updateForm = (updates: Partial<WizardState>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
    setError(null);
  };

  const handleNext = () => {
    // Validation
    if (currentStep === 1 && (!formData.product_name || !formData.product_description)) {
      setError('Please fill in all product details.');
      return;
    }
    if (currentStep === 2 && (!formData.destination_country || !formData.destination_port)) {
      setError('Please specify the destination country and port.');
      return;
    }
    if (currentStep === 3 && (!formData.shipment_value_usd || !formData.quantity_units)) {
      setError('Please provide valid commercial and quantity values.');
      return;
    }
    
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API Call / SET 3 Integration
    setTimeout(() => {
      const newId = `proj-${Date.now().toString().slice(-4)}`;
      addProject({
        id: newId,
        msme_id: profile?.id || 'msme-001',
        title: `${formData.destination_country} Market Entry: ${formData.product_name}`,
        product_id: 'prod-new',
        product_name: formData.product_name,
        destination_country: formData.destination_country,
        destination_port: formData.destination_port,
        origin_port: 'Nhava Sheva, India',
        incoterm: formData.incoterm as any,
        shipping_mode: formData.shipping_mode as any,
        shipment_value_usd: formData.shipment_value_usd,
        quantity_units: formData.quantity_units,
        target_dispatch_date: formData.target_dispatch_date,
        status: 'ANALYZING',
        readiness_score: 0,
        completion_percentage: 10,
        risk_level: 'MEDIUM',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      setIsSubmitting(false);
      // Navigate to Agent Trace Page as requested
      navigate(`/projects/${newId}/agents`);
    }, 1500);
  };

  // Sub-components for Steps
  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-10 overflow-x-auto pb-4 gap-2 px-2 relative">
      {/* Background linking bar */}
      <div className="absolute top-5 left-10 right-10 h-0.5 bg-slate-800 z-0"></div>
      
      {/* Animated active linking bar */}
      <div 
        className="absolute top-5 left-10 h-0.5 bg-indigo-500 z-0 transition-all duration-700 ease-in-out shadow-[0_0_10px_rgba(99,102,241,0.8)]"
        style={{ width: `calc(${((currentStep - 1) / (STEPS.length - 1)) * 100}% - 20px)` }}
      ></div>

      {STEPS.map((step, idx) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isPassed = currentStep > step.id;
        
        return (
          <div key={step.id} className="flex flex-col items-center gap-3 min-w-[80px] relative z-10">
            <div className={`
              w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500
              ${isActive ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.6)] scale-110' : 
                isPassed ? 'bg-slate-800 text-indigo-400 border border-indigo-500/30' : 
                'bg-slate-900 border border-slate-800 text-slate-500'}
            `}>
              {isPassed ? <Check size={18} strokeWidth={3} className="animate-in zoom-in duration-300" /> : <Icon size={18} className={isActive ? 'animate-pulse' : ''} />}
            </div>
            <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 ${isActive ? 'text-white' : isPassed ? 'text-slate-300' : 'text-slate-600'}`}>
              {step.title}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-12">
      <div className="border-b border-slate-800/80 pb-6 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-4 shadow-[0_0_15px_-3px_rgba(99,102,241,0.2)] animate-fade-in-up">
          <Sparkles size={14} /> AI Analysis Engine
        </div>
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>New Export Project</h1>
        <p className="text-sm text-slate-400 mt-3 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Configure a new export target to initialize the autonomous AI pipeline. Our agents will generate compliance and documentation roadmaps instantly.
        </p>
      </div>

      <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        {renderStepIndicator()}
      </div>

      <Card className="p-8 border-slate-800/60 bg-slate-900/40 backdrop-blur-2xl shadow-2xl overflow-hidden relative">
        {/* Subtle glowing orb inside the card */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        {error && (
          <Alert variant="danger" title="Missing Information" className="mb-6 relative z-10">
            {error}
          </Alert>
        )}

        <div className="relative z-10 min-h-[300px]">
          {/* STEP 1: Product */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg"><Package className="text-indigo-400" /></div> Product Information
              </h2>
              <div className="space-y-6">
                <Input
                  label="Product Name"
                  placeholder="e.g. Organic Turmeric Powder"
                  value={formData.product_name}
                  onChange={(e) => updateForm({ product_name: e.target.value })}
                  required
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
                <Textarea
                  label="Detailed Technical Description (Used by AI for HS Classification)"
                  rows={5}
                  placeholder="Provide exact physical characteristics, packaging type, active ingredients, etc."
                  value={formData.product_description}
                  onChange={(e) => updateForm({ product_description: e.target.value })}
                  required
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Destination */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg"><Globe2 className="text-blue-400" /></div> Target Destination
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Target Country"
                  value={formData.destination_country}
                  onChange={(e) => updateForm({ destination_country: e.target.value })}
                  options={[
                    { value: 'Germany', label: '🇩🇪 Germany (EU)' },
                    { value: 'Australia', label: '🇦🇺 Australia' },
                    { value: 'United Arab Emirates', label: '🇦🇪 UAE' },
                    { value: 'United States', label: '🇺🇸 United States' },
                  ]}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
                <Input
                  label="Destination Port (Optional)"
                  placeholder="e.g. Hamburg, Jebel Ali"
                  value={formData.destination_port}
                  onChange={(e) => updateForm({ destination_port: e.target.value })}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
              </div>
              <Alert variant="info" title="AI Compliance Routing" className="mt-8 border-blue-500/20 bg-blue-500/10 text-blue-300">
                The selected destination will automatically trigger the appropriate SanctionWatch and DutyOpt agents to evaluate localized import restrictions.
              </Alert>
            </div>
          )}

          {/* STEP 3: Commercials */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-emerald-500/20 rounded-lg"><Ship className="text-emerald-400" /></div> Quantity & Commercials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Total Consignment Value (USD)"
                  type="number"
                  value={formData.shipment_value_usd}
                  onChange={(e) => updateForm({ shipment_value_usd: Number(e.target.value) })}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
                <Input
                  label="Quantity (KG/Units)"
                  type="number"
                  value={formData.quantity_units}
                  onChange={(e) => updateForm({ quantity_units: Number(e.target.value) })}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <Select
                  label="Incoterms 2020"
                  value={formData.incoterm}
                  onChange={(e) => updateForm({ incoterm: e.target.value })}
                  options={[
                    { value: 'CIF', label: 'CIF (Cost, Insurance & Freight)' },
                    { value: 'FOB', label: 'FOB (Free on Board)' },
                    { value: 'DDP', label: 'DDP (Delivered Duty Paid)' },
                  ]}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
                <Select
                  label="Transport Mode"
                  value={formData.shipping_mode}
                  onChange={(e) => updateForm({ shipping_mode: e.target.value })}
                  options={[
                    { value: 'Ocean FCL', label: 'Ocean Freight (FCL)' },
                    { value: 'Ocean LCL', label: 'Ocean Freight (LCL)' },
                    { value: 'Air Cargo', label: 'Air Cargo' },
                  ]}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
                <Input
                  label="Target Dispatch Date"
                  type="date"
                  value={formData.target_dispatch_date}
                  onChange={(e) => updateForm({ target_dispatch_date: e.target.value })}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
              </div>
            </div>
          )}

          {/* STEP 4: MSME Profile Review */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg"><Building2 className="text-purple-400" /></div> MSME Business Context
              </h2>
              <div className="bg-slate-900/80 border border-slate-700/50 rounded-2xl p-8 space-y-4 shadow-inner">
                <p className="text-slate-400 text-sm mb-6">The AI pipeline will use your existing MSME Profile to automatically generate specific certificates and evaluate compliance risk.</p>
                
                <div className="grid grid-cols-2 gap-y-8">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">Entity</span>
                    <strong className="text-white text-lg">{profile?.legal_entity_name || 'Vedic Pure Botanicals'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">Operations</span>
                    <strong className="text-white text-lg capitalize">{profile?.operations_type || 'Manufacturing & Trading'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">IEC</span>
                    <strong className="text-white text-lg font-mono tracking-wider">{profile?.iec_number || '0519088421'}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">Certifications active</span>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <CheckCircle2 size={14} />
                      <strong className="text-sm">{(profile?.certifications || []).length || 2} registered</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Language */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-amber-500/20 rounded-lg"><Languages className="text-amber-400" /></div> Preferred Analysis Language
              </h2>
              <p className="text-sm text-slate-400 mb-6">
                ExportEase AI can translate compliance rules, dashboard insights, and documentation requirements into your preferred regional language on the fly.
              </p>
              <div className="max-w-md">
                <Select
                  label="AI Report Language Output"
                  value={formData.preferred_language}
                  onChange={(e) => updateForm({ preferred_language: e.target.value })}
                  options={[
                    { value: 'English', label: 'English' },
                    { value: 'Hindi', label: 'हिंदी (Hindi)' },
                    { value: 'Marathi', label: 'मराठी (Marathi)' },
                    { value: 'Tamil', label: 'தமிழ் (Tamil)' },
                    { value: 'Gujarati', label: 'ગુજરાતી (Gujarati)' },
                  ]}
                  className="bg-slate-900/60 border-slate-700/60 focus:bg-slate-800 focus:border-indigo-500 h-12"
                />
              </div>
            </div>
          )}

          {/* STEP 6: Confirmation */}
          {currentStep === 6 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg"><Sparkles className="text-indigo-400" /></div> Review & Launch Pipeline
              </h2>
              
              <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 backdrop-blur-md relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

                <div className="col-span-full border-b border-indigo-500/20 pb-6 relative z-10">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-2">Product payload</span>
                  <div className="font-black text-white text-2xl">{formData.product_name}</div>
                  <div className="text-slate-400 mt-2 text-sm leading-relaxed">{formData.product_description}</div>
                </div>

                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Destination</span>
                  <span className="text-white font-medium">{formData.destination_country} <span className="text-slate-400">({formData.destination_port || 'Any'})</span></span>
                </div>
                
                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Commercial Value</span>
                  <span className="text-emerald-400 font-mono font-bold text-lg">${formData.shipment_value_usd.toLocaleString()}</span>
                </div>
                
                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Logistics</span>
                  <span className="text-white font-medium">{formData.incoterm} via {formData.shipping_mode}</span>
                </div>
                
                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Language</span>
                  <span className="text-white font-medium">{formData.preferred_language}</span>
                </div>
              </div>

              <Alert variant="warning" title="Analysis Notice" className="bg-slate-900/80 border-amber-500/20 text-slate-300">
                Clicking <strong className="text-white">Start Autonomous Analysis</strong> will invoke SET 3 multi-agent protocols. This will generate a full compliance trace and configure your export roadmap.
              </Alert>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between mt-12 pt-8 border-t border-slate-800/80 relative z-10">
          <Button
            type="button"
            variant="ghost"
            leftIcon={<ArrowLeft size={16} />}
            onClick={handleBack}
            disabled={currentStep === 1 || isSubmitting}
            className={`text-slate-400 hover:text-white ${currentStep === 1 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            Back
          </Button>
          
          {currentStep < STEPS.length ? (
            <Button
              type="button"
              variant="primary"
              className="bg-indigo-600 hover:bg-indigo-500 h-11 px-6 shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)]"
              rightIcon={<ChevronRight size={18} />}
              onClick={handleNext}
            >
              Next Step
            </Button>
          ) : (
            <Button
              type="button"
              variant="agent"
              size="lg"
              className="h-14 px-8 text-base shadow-[0_0_40px_-5px_rgba(99,102,241,0.6)] hover:shadow-[0_0_60px_-5px_rgba(99,102,241,0.8)] transition-all duration-300 group"
              rightIcon={<Sparkles size={20} className="group-hover:animate-pulse" />}
              onClick={handleSubmit}
              isLoading={isSubmitting}
            >
              Start Autonomous Analysis
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
