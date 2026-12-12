import { create } from 'zustand';
import { MSMEProfileDTO } from '@/types';
import { msmeApi } from '@/services/api/api';

interface ProfileState {
  profile: MSMEProfileDTO | null;
  isLoading: boolean;
  error: string | null;
  isSaved: boolean;
  fetchProfile: () => Promise<void>;
  saveProfile: (payload: Partial<MSMEProfileDTO>) => Promise<void>;
  clearSaved: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  isLoading: false,
  error: null,
  isSaved: false,

  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await msmeApi.getProfile();
      set({ profile: data, isLoading: false });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.message || 'Failed to fetch profile', 
        isLoading: false 
      });
    }
  },

  saveProfile: async (payload: Partial<MSMEProfileDTO>) => {
    set({ isLoading: true, error: null, isSaved: false });
    try {
      // In a real app, we might check if profile exists to decide between POST and PUT
      // but for simplicity we'll use updateProfile (PUT)
      const data = await msmeApi.updateProfile(payload);
      set({ profile: data, isLoading: false, isSaved: true });
    } catch (err: any) {
      set({ 
        error: err.response?.data?.message || 'Failed to save profile. Please check your inputs.', 
        isLoading: false 
      });
    }
  },

  clearSaved: () => set({ isSaved: false })
}));
