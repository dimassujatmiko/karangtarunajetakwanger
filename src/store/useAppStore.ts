import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (value: boolean) => void;
  userRole: 'admin' | 'member' | 'guest';
  setUserRole: (role: 'admin' | 'member' | 'guest') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false, // Maintain onboarding for prototype journey
      setHasSeenOnboarding: (value) => set({ hasSeenOnboarding: value }),
      userRole: 'admin', // Defaulting to 'admin' for prototype demo
      setUserRole: (role) => set({ userRole: role }),
    }),
    {
      name: 'app-storage-v2', // Incremented version to force reset for demo
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
