import React, { useState, useEffect } from 'react';
import { Building2, Save, MapPin, Phone, Mail, Globe, Sparkles, X, Plus } from 'lucide-react';
import { Button, Input, Select, Card, Alert } from '@/components/ui';
import { MSMEProfileDTO } from '@/types';
import { useProfileStore } from '@/stores/profileStore';

export const ProfileForm: React.FC = () => {
  const { profile, saveProfile, isLoading, error, isSaved, clearSaved } = useProfileStore();

  const [formData, setFormData] = useState<Partial<MSMEProfileDTO>>({
    legal_entity_name: '',
    business_type: 'private_limited',
    operations_type: 'both',
    headquarters_address: '',
    contact_email: '',
    contact_phone: '',
    years_in_export: 0,
    preferred_language: 'English',
    target_markets: [],
    product_categories: [],
    certifications: [],
  });

  const [newMarket, setNewMarket] = useState('');
  const [newCert, setNewCert] = useState('');

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  useEffect(() => {
    if (isSaved) {
      const timer = setTimeout(() => clearSaved(), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSaved, clearSaved]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveProfile(formData);
  };

  const addArrayItem = (field: 'target_markets' | 'certifications', value: string, setter: React.Dispatch<React.SetStateAction<string>>) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] || []), value.trim()]
    }));
    setter('');
  };

  const removeArrayItem = (field: 'target_markets' | 'certifications', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index)
    }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      
      {error && (
        <Alert variant="danger" title="Validation Error">
          {error}
        </Alert>
      )}

      {isSaved && (
        <Alert variant="success" title="Profile Saved Successfully">
          Your MSME business information has been updated and synchronized with the AI context engine.
        </Alert>
      )}

      {/* Core Business Info */}
      <Card className="p-6 space-y-4 border-subtle">
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-bold text-primary flex items-center gap-2">
            <Building2 size={16} className="text-brand-400" />
            <span>Business Entity Details</span>
          </h3>
          <div className="text-xs text-brand-400 flex items-center gap-1 bg-brand-500/10 px-2 py-1 rounded-md">
            <Sparkles size={12} /> AI Context Base
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Legal Registered Name"
            value={formData.legal_entity_name || ''}
            onChange={(e) => setFormData({ ...formData, legal_entity_name: e.target.value })}
            required
          />
          <Select
            label="Business Type"
            value={formData.business_type || 'private_limited'}
            onChange={(e) => setFormData({ ...formData, business_type: e.target.value as any })}
            options={[
              { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
              { value: 'partnership', label: 'Partnership' },
              { value: 'llp', label: 'Limited Liability Partnership (LLP)' },
              { value: 'private_limited', label: 'Private Limited Company' },
              { value: 'public_limited', label: 'Public Limited Company' },
            ]}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Operations Type (Affects regulatory mapping)"
            value={formData.operations_type || 'both'}
            onChange={(e) => setFormData({ ...formData, operations_type: e.target.value as any })}
            options={[
              { value: 'manufacturing', label: 'Manufacturing Only' },
              { value: 'trading', label: 'Trading / Merchant Exporter' },
              { value: 'both', label: 'Manufacturing & Trading' },
            ]}
          />
          <Input
            label="Years in Export"
            type="number"
            min="0"
            value={formData.years_in_export || 0}
            onChange={(e) => setFormData({ ...formData, years_in_export: Number(e.target.value) })}
            required
          />
        </div>
      </Card>

      {/* Target Markets & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Target Markets */}
        <Card className="p-6 space-y-4 border-subtle">
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Globe size={16} className="text-cyan-400" />
              <span>Target Markets</span>
            </h3>
            <div className="text-[10px] text-cyan-400 flex items-center gap-1 bg-cyan-500/10 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Used for risk analysis
            </div>
          </div>
          <p className="text-xs text-muted">Which countries are you actively trying to export to?</p>
          
          <div className="flex flex-wrap gap-2 mb-2">
            {(formData.target_markets || []).map((market, idx) => (
              <div key={idx} className="flex items-center gap-1 bg-surface-hover/80 text-primary text-xs px-2 py-1 rounded-md border border-medium">
                {market}
                <button type="button" onClick={() => removeArrayItem('target_markets', idx)} className="text-muted hover:text-rose-400">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Input 
              value={newMarket} 
              onChange={(e) => setNewMarket(e.target.value)} 
              placeholder="e.g. Germany, UAE..." 
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addArrayItem('target_markets', newMarket, setNewMarket);
                }
              }}
            />
            <Button type="button" variant="outline" onClick={() => addArrayItem('target_markets', newMarket, setNewMarket)}>
              <Plus size={16} />
            </Button>
          </div>
        </Card>

        {/* Certifications */}
        <Card className="p-6 space-y-4 border-subtle">
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Building2 size={16} className="text-emerald-400" />
              <span>Certifications</span>
            </h3>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Reduces compliance friction
            </div>
          </div>
          <p className="text-xs text-muted">Add any existing certifications (ISO, GMP, Halal, etc.)</p>
          
          <div className="flex flex-wrap gap-2 mb-2">
            {(formData.certifications || []).map((cert, idx) => (
              <div key={idx} className="flex items-center gap-1 bg-surface-hover/80 text-primary text-xs px-2 py-1 rounded-md border border-medium">
                {cert}
                <button type="button" onClick={() => removeArrayItem('certifications', idx)} className="text-muted hover:text-rose-400">
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Input 
              value={newCert} 
              onChange={(e) => setNewCert(e.target.value)} 
              placeholder="e.g. ISO 9001:2015..." 
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addArrayItem('certifications', newCert, setNewCert);
                }
              }}
            />
            <Button type="button" variant="outline" onClick={() => addArrayItem('certifications', newCert, setNewCert)}>
              <Plus size={16} />
            </Button>
          </div>
        </Card>
      </div>

      {/* Contact Info */}
      <Card className="p-6 space-y-4 border-subtle">
        <h3 className="text-sm font-bold text-primary flex items-center gap-2">
          <MapPin size={16} className="text-muted" />
          <span>Contact & Locations</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Official Export Email"
            type="email"
            value={formData.contact_email || ''}
            onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
            leftIcon={<Mail size={16} />}
            required
          />
          <Input
            label="Phone / Mobile"
            value={formData.contact_phone || ''}
            onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
            leftIcon={<Phone size={16} />}
            required
          />
        </div>
        <Input
          label="Headquarters Address"
          value={formData.headquarters_address || ''}
          onChange={(e) => setFormData({ ...formData, headquarters_address: e.target.value })}
          required
        />
      </Card>

      <div className="flex justify-end pt-4">
        <Button 
          type="submit" 
          variant="primary" 
          size="lg" 
          leftIcon={<Save size={16} />}
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save MSME Profile'}
        </Button>
      </div>
    </form>
  );
};
