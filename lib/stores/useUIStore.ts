import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemeMode, UIState } from '@/lib/types';

interface UIStore extends UIState {
  // Actions
  setThemeMode: (mode: ThemeMode) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarWidth: (width: number) => void;
  setFontSize: (size: number) => void;
  setFontFamily: (family: string) => void;
}

const DEFAULT_SIDEBAR_WIDTH = 280;
const MIN_SIDEBAR_WIDTH = 200;
const MAX_SIDEBAR_WIDTH = 400;

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      // Initial state
      themeMode: 'light', // Default to light for SSR consistency
      sidebarOpen: true,
      sidebarWidth: DEFAULT_SIDEBAR_WIDTH,
      fontSize: 16,
      fontFamily: 'Inter',

      // Actions
      setThemeMode: (mode) => set({ themeMode: mode }),
      
      toggleSidebar: () => set((state) => ({ 
        sidebarOpen: !state.sidebarOpen 
      })),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      setSidebarWidth: (width) => set({ 
        sidebarWidth: Math.min(Math.max(width, MIN_SIDEBAR_WIDTH), MAX_SIDEBAR_WIDTH)
      }),
      
      setFontSize: (size) => set({ 
        fontSize: Math.min(Math.max(size, 12), 24)
      }),
      
      setFontFamily: (family) => set({ fontFamily: family }),
    }),
    {
      name: 'ui-storage',
      skipHydration: false,
    }
  )
);
