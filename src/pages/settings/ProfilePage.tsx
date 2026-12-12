import React from 'react';
import { User, Building2, FileText, BadgeCheck, Camera } from 'lucide-react';
import { Card, Input, Button, Badge } from '@/components/ui';
import { useProfileStore } from '@/stores/profileStore';

export const ProfilePage: React.FC = () => {
  const { profile } = useProfileStore();

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 pb-12">
      
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          MSME Profile
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Manage your business identity, IEC details, and corporate structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Sidebar (Avatar & Quick Info) */}
        <div className="space-y-6">
          <Card className="p-6 bg-slate-900/60 border-slate-800 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-slate-700 relative overflow-hidden mb-4 group cursor-pointer">
              <img src="https://ui-avatars.com/api/?name=Anita+Kumari&background=4f46e5&color=fff&size=128" alt="Profile" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="text-white" />
              </div>
            </div>
            <h3 className="font-bold text-lg text-white">Anita Kumari</h3>
            <p className="text-indigo-400 text-sm mb-4">Managing Director</p>
            <div className="w-full border-t border-slate-800 pt-4 flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Status</span>
                <Badge variant="success">Verified Exporter</Badge>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Joined</span>
                <span className="text-slate-300">Mar 2024</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content (Forms) */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card className="p-8 bg-slate-900/60 border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Building2 className="text-indigo-400" size={20} /> Corporate Identity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Legal Entity Name" defaultValue={profile?.legal_entity_name || "Vedic Pure Botanicals"} className="bg-slate-900/50" />
              <Input label="Business Type" defaultValue={profile?.operations_type || "Manufacturing"} className="bg-slate-900/50" />
              <div className="md:col-span-2">
                <Input label="Registered Address" defaultValue="142 Industrial Area Phase 2, Pune, Maharashtra 411038" className="bg-slate-900/50" />
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-slate-900/60 border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <FileText className="text-blue-400" size={20} /> Trade Identifiers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="IEC (Importer-Exporter Code)" defaultValue={profile?.iec_number || "0519088421"} className="bg-slate-900/50 font-mono" />
              <Input label="GSTIN" defaultValue="27AADCV1234F1Z5" className="bg-slate-900/50 font-mono" />
              <Input label="AD Code (Authorized Dealer)" defaultValue="0234567" className="bg-slate-900/50 font-mono" />
              <Input label="RCMC Number" defaultValue="FIEO/WR/1234/2024" className="bg-slate-900/50 font-mono" />
            </div>
          </Card>

          <Card className="p-8 bg-slate-900/60 border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BadgeCheck className="text-emerald-400" size={20} /> Certifications
              </h3>
              <Button size="sm" variant="outline" className="border-slate-700">Add Certificate</Button>
            </div>
            <div className="space-y-3">
              {['ISO 9001:2015', 'FSSAI Central License', 'Organic NPOP (India)'].map((cert, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                  <span className="text-slate-300 font-medium">{cert}</span>
                  <Badge variant="success">Active</Badge>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex justify-end pt-4">
            <Button variant="primary" size="lg" className="px-8 bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)]">
              Save Changes
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
