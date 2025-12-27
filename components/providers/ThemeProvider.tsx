'use client';

import { ThemeProvider as MUIThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useEffect, useMemo, useState } from 'react';
import { useUIStore } from '@/lib/stores/useUIStore';
import { getTheme } from '@/styles/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [mounted, setMounted] = useState(false);
  const themeMode = useUIStore((state) => state.themeMode);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine the actual theme mode (handle 'system' preference)
  const actualMode = useMemo(() => {
    // During SSR or before mount, always use light mode
    if (!mounted) {
      return 'light';
    }
    
    if (themeMode === 'system') {
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return themeMode;
  }, [themeMode, mounted]);

  const theme = useMemo(() => getTheme(actualMode), [actualMode]);

  // Listen for system theme changes when in 'system' mode
  useEffect(() => {
    if (!mounted || themeMode !== 'system') return;
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = () => {
      // Force re-render
      setMounted(false);
      requestAnimationFrame(() => setMounted(true));
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [themeMode, mounted]);

  return (
    <MUIThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MUIThemeProvider>
  );
}
