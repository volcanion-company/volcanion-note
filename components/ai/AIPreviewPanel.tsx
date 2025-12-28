/**
 * AIPreviewPanel - Preview AI Output Before Committing
 * 
 * Shows AI-generated content with options to:
 * - Accept (replace selection)
 * - Insert below
 * - Regenerate
 * - Cancel
 * 
 * UX Principles:
 * - Preview before commit
 * - Clear action buttons
 * - Keyboard shortcuts
 * - Non-blocking
 */

'use client';

import { useEffect } from 'react';
import {
  Paper,
  Box,
  Typography,
  Button,
  IconButton,
  Divider,
  CircularProgress,
  useTheme,
  Chip,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useAIStore } from '@/lib/stores/ai.store';

interface AIPreviewPanelProps {
  onAccept?: (output: string, mode: 'replace' | 'insert') => void;
  onCancel?: () => void;
}

export function AIPreviewPanel({ onAccept, onCancel }: AIPreviewPanelProps) {
  const theme = useTheme();
  const { preview, loading, closePreview, executeAction } = useAIStore();

  // Keyboard shortcuts
  useEffect(() => {
    if (!preview.isOpen) return;

    const handleKeyboard = (e: KeyboardEvent) => {
      // Cmd/Ctrl + Enter: Accept and replace
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        handleAccept('replace');
      }
      // Escape: Cancel
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCancel();
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [preview.isOpen, preview.result]);

  const handleAccept = (mode: 'replace' | 'insert') => {
    if (!preview.result) return;
    onAccept?.(preview.result.output, mode);
    closePreview();
  };

  const handleCancel = () => {
    onCancel?.();
    closePreview();
  };

  const handleRegenerate = () => {
    if (!preview.result) return;
    executeAction({
      action: preview.result.action,
      input: preview.result.input,
    });
  };

  const handleCopy = () => {
    if (!preview.result) return;
    navigator.clipboard.writeText(preview.result.output);
  };

  if (!preview.isOpen) return null;

  return (
    <Paper
      elevation={12}
      sx={{
        position: 'fixed',
        top: preview.position?.top || 100,
        left: preview.position?.left || 100,
        maxWidth: 600,
        minWidth: 400,
        maxHeight: 500,
        zIndex: 1500,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'background.paper',
        border: 2,
        borderColor: 'primary.main',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 1.5,
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" fontWeight={600}>
            AI Preview
          </Typography>
          {preview.result && (
            <Chip
              label={preview.result.action}
              size="small"
              sx={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'inherit',
                textTransform: 'capitalize',
              }}
            />
          )}
        </Box>
        <IconButton size="small" onClick={handleCancel} sx={{ color: 'inherit' }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider />

      {/* Content */}
      <Box
        sx={{
          flex: 1,
          p: 2,
          overflow: 'auto',
          backgroundColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.50',
        }}
      >
        {loading.isLoading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={32} />
            <Typography variant="body2" sx={{ ml: 2, color: 'text.secondary' }}>
              Generating...
            </Typography>
          </Box>
        ) : preview.result ? (
          <Typography
            variant="body2"
            component="pre"
            sx={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontFamily: 'inherit',
              m: 0,
            }}
          >
            {preview.result.output}
          </Typography>
        ) : null}
      </Box>

      <Divider />

      {/* Actions */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 1.5,
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<CheckIcon />}
            onClick={() => handleAccept('replace')}
            disabled={loading.isLoading || !preview.result}
          >
            Replace
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() => handleAccept('insert')}
            disabled={loading.isLoading || !preview.result}
          >
            Insert
          </Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton size="small" onClick={handleCopy} disabled={!preview.result}>
            <ContentCopyIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={handleRegenerate} disabled={loading.isLoading || !preview.result}>
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Metadata */}
      {preview.result?.metadata && (
        <>
          <Divider />
          <Box sx={{ px: 1.5, py: 0.5, backgroundColor: 'action.hover' }}>
            <Typography variant="caption" color="text.secondary">
              {preview.result.metadata.model} • {preview.result.metadata.latency}ms • {preview.result.metadata.tokensUsed} tokens
            </Typography>
          </Box>
        </>
      )}
    </Paper>
  );
}
