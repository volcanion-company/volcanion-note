/**
 * AISelectionToolbar - Floating Toolbar for Selected Text
 * 
 * Appears when user selects text in editor.
 * Provides quick AI actions on selection.
 * 
 * UX Principles:
 * - Small, non-intrusive
 * - Positioned near selection
 * - Keyboard accessible
 * - Quick actions only
 */

'use client';

import { useEffect } from 'react';
import {
  Paper,
  IconButton,
  Tooltip,
  Box,
  Divider,
  useTheme,
} from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SummarizeIcon from '@mui/icons-material/Summarize';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import TranslateIcon from '@mui/icons-material/Translate';
import CompressIcon from '@mui/icons-material/Compress';
import ExpandIcon from '@mui/icons-material/Expand';
import { useAIStore } from '@/lib/stores/ai.store';
import { AIActionType } from '@/lib/types/ai';

interface AISelectionToolbarProps {
  onActionExecuted?: () => void;
}

export function AISelectionToolbar({ onActionExecuted }: AISelectionToolbarProps) {
  const theme = useTheme();
  const {
    isSelectionToolbarOpen,
    selectionToolbarPosition,
    selectedText,
    closeSelectionToolbar,
    executeAction,
  } = useAIStore();

  // Close on Escape
  useEffect(() => {
    if (!isSelectionToolbarOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSelectionToolbar();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isSelectionToolbarOpen, closeSelectionToolbar]);

  if (!isSelectionToolbarOpen || !selectionToolbarPosition) {
    return null;
  }

  const handleAction = async (action: AIActionType) => {
    await executeAction({
      action,
      input: selectedText,
    });
    onActionExecuted?.();
  };

  return (
    <Paper
      elevation={8}
      sx={{
        position: 'fixed',
        top: selectionToolbarPosition.top,
        left: selectionToolbarPosition.left,
        zIndex: 1400,
        display: 'flex',
        gap: 0.5,
        p: 0.5,
        backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'background.paper',
        border: 1,
        borderColor: 'primary.main',
        borderRadius: 1,
        boxShadow: theme.shadows[8],
      }}
    >
      <Tooltip title="Rewrite (clearer)">
        <IconButton
          size="small"
          onClick={() => handleAction('rewrite')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <AutoFixHighIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Summarize">
        <IconButton
          size="small"
          onClick={() => handleAction('summarize')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <SummarizeIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Explain">
        <IconButton
          size="small"
          onClick={() => handleAction('explain')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <HelpOutlineIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem />

      <Tooltip title="Make shorter">
        <IconButton
          size="small"
          onClick={() => handleAction('shorter')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <CompressIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Make longer">
        <IconButton
          size="small"
          onClick={() => handleAction('longer')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <ExpandIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Translate">
        <IconButton
          size="small"
          onClick={() => handleAction('translate')}
          sx={{ '&:hover': { backgroundColor: 'primary.dark', color: 'primary.contrastText' } }}
        >
          <TranslateIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Paper>
  );
}
