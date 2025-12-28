/**
 * AIInlineCompletion - Ghost Text Completion
 * 
 * Shows AI suggestions as ghost text (gray, inline).
 * Non-intrusive, appears on Ctrl+Space.
 * 
 * UX Principles:
 * - Ghost text only (no popup)
 * - Tab to accept
 * - Esc to dismiss
 * - Doesn't block typing
 */

'use client';

import { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useAIStore } from '@/lib/stores/ai.store';

interface AIInlineCompletionProps {
  editorRef?: React.RefObject<any>;
  onAccept?: (text: string) => void;
}

export function AIInlineCompletion({ editorRef, onAccept }: AIInlineCompletionProps) {
  const { completion, acceptCompletion, dismissCompletion } = useAIStore();

  // Handle keyboard shortcuts
  useEffect(() => {
    if (!completion) return;

    const handleKeyboard = (e: KeyboardEvent) => {
      // Tab: Accept completion
      if (e.key === 'Tab') {
        e.preventDefault();
        onAccept?.(completion.text);
        acceptCompletion();
      }
      // Escape: Dismiss
      if (e.key === 'Escape') {
        e.preventDefault();
        dismissCompletion();
      }
      // Any typing: Dismiss (let user continue typing)
      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
        dismissCompletion();
      }
    };

    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [completion, acceptCompletion, dismissCompletion, onAccept]);

  if (!completion) return null;

  // Note: In production, this would be rendered as Monaco decoration
  // For now, we show a visual indicator
  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1300,
        backgroundColor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        px: 2,
        py: 1,
        boxShadow: 3,
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
        AI Suggestion (Tab to accept, Esc to dismiss)
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: 'text.disabled',
          fontStyle: 'italic',
          fontFamily: 'monospace',
        }}
      >
        {completion.text}
      </Typography>
    </Box>
  );
}
