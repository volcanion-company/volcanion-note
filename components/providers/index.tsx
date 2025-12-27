'use client';

import { ThemeProvider } from './ThemeProvider';
import { ReactQueryProvider } from './ReactQueryProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Combines all app-level providers
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ReactQueryProvider>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </ReactQueryProvider>
  );
}
