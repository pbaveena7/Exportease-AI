import React from 'react';
import { User as UserIcon, Building2, ShieldCheck, FileCheck, Globe, MapPin } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';
import { useProfileStore } from '@/stores/profileStore';

export const ProfileOverview: React.FC = () => {
  const { user } = useAuthStore();
  const { profile } = useProfileStore();

  if (!profile) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <Card className="p-6 space-y-4 border-subtle">
        <h3 className="text-sm font-bold text-primary flex items-center gap-2">
          <UserIcon size={16} className="text-brand-400" />
          <span>Account Snapshot</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-surface-elevated/60 border border-subtle">
            <span className="text-muted text-[10px] uppercase tracking-wider">Full Name</span>
            <div className="text-primary font-semibold mt-1">{user?.full_name || 'N/A'}</div>
          </div>
          <div className="p-3 rounded-xl bg-surface-elevated/60 border border-subtle">
            <span className="text-muted text-[10px] uppercase tracking-wider">Role</span>
            <div className="text-primary font-semibold mt-1">{user?.role || 'MSME_USER'}</div>
          </div>
          <div className="p-3 rounded-xl bg-surface-elevated/60 border border-subtle">
            <span className="text-muted text-[10px] uppercase tracking-wider">Business Type</span>
            <div className="text-primary font-semibold mt-1 capitalize">{profile.business_type?.replace('_', ' ') || 'Private Limited'}</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4 border-subtle">
          <h3 className="text-sm font-bold text-primary flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span>AI Context Utilization</span>
          </h3>
          <p className="text-xs text-muted leading-relaxed">
            The multi-agent export pipeline uses your profile data to personalize workflows.
          </p>
          <ul className="space-y-3 text-xs text-secondary">
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-1.5" />
              <span><strong className="text-primary">Operations Type</strong> ({profile.operations_type || 'both'}) determines which manufacturing compliance checks are run.</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5" />
              <span><strong className="text-primary">Target Markets</strong> ({(profile.target_markets || []).length}) are prioritized in risk and duty analysis modules.</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
              <span><strong className="text-primary">Certifications</strong> ({(profile.certifications || []).length}) are automatically mapped to destination requirements to identify gaps.</span>
            </li>
          </ul>
        </Card>

        <Card className="p-6 space-y-4 border-subtle">
          <h3 className="text-sm font-bold text-primary flex items-center gap-2">
            <Building2 size={16} className="text-blue-400" />
            <span>Active Certifications & Markets</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-muted block mb-2">Certifications</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.certifications || []).length > 0 ? (
                  profile.certifications?.map((c, i) => (
                    <Badge key={i} variant="outline" className="border-blue-500/20 text-blue-300 bg-blue-500/10">
                      {c}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-muted italic">None specified</span>
                )}
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider text-muted block mb-2">Target Markets</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.target_markets || []).length > 0 ? (
                  profile.target_markets?.map((m, i) => (
                    <Badge key={i} variant="outline" className="border-cyan-500/20 text-cyan-300 bg-cyan-500/10">
                      {m}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-muted italic">None specified</span>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
