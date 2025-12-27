'use client';

import { AppBar, Toolbar, IconButton, Typography, Box, InputBase, Avatar, Tooltip, useTheme, alpha } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AddIcon from '@mui/icons-material/Add';
import { useUIStore } from '@/lib/stores/useUIStore';

interface TopAppBarProps {
  onMenuClick: () => void;
  onSearchClick: () => void;
  onNewNoteClick: () => void;
}

export function TopAppBar({ onMenuClick, onSearchClick, onNewNoteClick }: TopAppBarProps) {
  const theme = useTheme();
  const { themeMode, setThemeMode } = useUIStore();

  const handleThemeToggle = () => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  };

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      color="default"
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        backdropFilter: 'blur(20px)',
        backgroundColor: alpha(theme.palette.background.paper, 0.9),
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
      }}
    >
      <Toolbar>
        {/* Menu Button */}
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo & Title */}
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            display: { xs: 'none', sm: 'block' },
            fontWeight: 600,
            mr: 3,
          }}
        >
          Volcanion Notes
        </Typography>

        {/* Search Bar */}
        <Box
          onClick={onSearchClick}
          sx={{
            position: 'relative',
            borderRadius: theme.shape.borderRadius,
            backgroundColor: theme.palette.mode === 'dark' 
              ? alpha(theme.palette.common.white, 0.15)
              : alpha(theme.palette.common.black, 0.05),
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark'
                ? alpha(theme.palette.common.white, 0.25)
                : alpha(theme.palette.common.black, 0.08),
              cursor: 'pointer',
            },
            marginRight: 2,
            marginLeft: 0,
            width: '100%',
            maxWidth: 600,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              padding: theme.spacing(0, 2),
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <SearchIcon />
          </Box>
          <InputBase
            placeholder="Search notes… (Cmd+K)"
            readOnly
            sx={{
              color: 'inherit',
              '& .MuiInputBase-input': {
                padding: theme.spacing(1, 1, 1, 0),
                paddingLeft: `calc(1em + ${theme.spacing(0)})`,
                width: '100%',
                cursor: 'pointer',
              },
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {/* New Note Button */}
          <Tooltip title="New Note">
            <IconButton 
              color="primary" 
              onClick={onNewNoteClick}
              sx={{ 
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.2),
                }
              }}
            >
              <AddIcon />
            </IconButton>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip title={themeMode === 'light' ? 'Dark Mode' : 'Light Mode'}>
            <IconButton color="inherit" onClick={handleThemeToggle}>
              {themeMode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>

          {/* User Avatar */}
          <Tooltip title="Profile">
            <IconButton sx={{ p: 0 }}>
              <Avatar 
                alt="User" 
                sx={{ 
                  width: 36, 
                  height: 36,
                  bgcolor: theme.palette.primary.main,
                }}
              >
                U
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
