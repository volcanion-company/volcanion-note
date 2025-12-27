'use client';

import { useState, useCallback } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { TopAppBar } from './TopAppBar';
import { Sidebar } from './Sidebar';
import { SearchDialog } from '@/components/ui/SearchDialog';
import { useUIStore } from '@/lib/stores/useUIStore';
import { useRouter } from 'next/navigation';

interface AppShellProps {
  children: React.ReactNode;
}

const TOOLBAR_HEIGHT = 64;

/**
 * Main application layout shell with AppBar, Sidebar, and content area
 */
export function AppShell({ children }: AppShellProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();
  
  const { sidebarOpen, sidebarWidth, toggleSidebar, setSidebarOpen } = useUIStore();
  const [searchOpen, setSearchOpen] = useState(false);

  const handleMenuClick = useCallback(() => {
    toggleSidebar();
  }, [toggleSidebar]);

  const handleSidebarClose = useCallback(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile, setSidebarOpen]);

  const handleSearchClick = useCallback(() => {
    setSearchOpen(true);
  }, []);

  const handleSearchClose = useCallback(() => {
    setSearchOpen(false);
  }, []);

  const handleNewNoteClick = useCallback(() => {
    router.push('/notes/new');
  }, [router]);

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Top AppBar */}
      <TopAppBar 
        onMenuClick={handleMenuClick}
        onSearchClick={handleSearchClick}
        onNewNoteClick={handleNewNoteClick}
      />

      {/* Sidebar */}
      <Sidebar 
        open={sidebarOpen}
        onClose={handleSidebarClose}
        width={sidebarWidth}
      />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: `${TOOLBAR_HEIGHT}px`,
          width: {
            xs: '100%',
            md: sidebarOpen ? `calc(100% - ${sidebarWidth}px)` : '100%',
          },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          overflow: 'auto',
          bgcolor: theme.palette.background.default,
        }}
      >
        {children}
      </Box>

      {/* Search Dialog */}
      <SearchDialog 
        open={searchOpen}
        onClose={handleSearchClose}
      />
    </Box>
  );
}
