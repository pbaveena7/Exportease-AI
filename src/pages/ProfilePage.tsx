import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';
import { useProfileStore } from '@/stores/profileStore';
import { ProfileOverview } from '@/components/profile/ProfileOverview';
import { ProfileForm } from '@/components/profile/ProfileForm';

export const ProfilePage: React.FC = () => {
  const { user } = useAuthStore();
  const { fetchProfile, isLoading } = useProfileStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'edit'>('overview');

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4">
      {/* Header */}
      <div className="border-b border-subtle pb-6">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
          <div className="flex items-center gap-3">
            <Badge variant="success" className="uppercase tracking-wider">Verified Exporter</Badge>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-muted font-mono">ID: {user?.msme_id || 'N/A'}</span>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${
                activeTab === 'overview' 
                  ? 'bg-brand-500 text-brand-950' 
                  : 'bg-surface-elevated text-muted hover:text-primary border border-subtle'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${
                activeTab === 'edit' 
                  ? 'bg-brand-500 text-brand-950' 
                  : 'bg-surface-elevated text-muted hover:text-primary border border-subtle'
              }`}
            >
              Edit Profile
            </button>
          </div>
        </div>
        
        <h1 className="text-3xl font-black text-primary mt-4 tracking-tight">MSME Business Profile</h1>
        <p className="text-sm text-muted mt-2 max-w-2xl">
          Maintain your core business details. The EXPORTease multi-agent pipeline uses this information to personalize your compliance requirements and market risk analyses.
        </p>
      </div>

      {isLoading && activeTab === 'overview' ? (
        <div className="flex items-center justify-center p-12 text-muted">
          Loading profile...
        </div>
      ) : activeTab === 'overview' ? (
        <ProfileOverview />
      ) : (
        <ProfileForm />
      )}
    </div>
  );
};
