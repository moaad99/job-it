import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark' | 'system';

interface AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  savedJobIds: string[];
  appliedJobIds: string[];
  toggleSavedJob: (id: string) => void;
  toggleAppliedJob: (id: string) => void;
  isSaved: (id: string) => boolean;
  isApplied: (id: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),

      savedJobIds: [] as string[],
      appliedJobIds: [] as string[],

      toggleSavedJob: (id) =>
        set((state) => {
          const has = state.savedJobIds.includes(id);
          return {
            savedJobIds: has
              ? state.savedJobIds.filter((x) => x !== id)
              : [...state.savedJobIds, id],
          };
        }),

      toggleAppliedJob: (id) =>
        set((state) => {
          const has = state.appliedJobIds.includes(id);
          return {
            appliedJobIds: has
              ? state.appliedJobIds.filter((x) => x !== id)
              : [...state.appliedJobIds, id],
          };
        }),

      isSaved: (id) => get().savedJobIds.includes(id),
      isApplied: (id) => get().appliedJobIds.includes(id),
    }),
    { name: 'job-it-storage' }
  )
);
