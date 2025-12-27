/**
 * EditorToolbar - Minimal Formatting Toolbar
 * 
 * Appears on text selection or hover.
 * Features:
 * - Bold, Italic, Code formatting
 * - Link insertion
 * - Mode switching (edit/preview/split)
 * - Focus mode toggle
 * 
 * UX: Compact, keyboard-accessible, auto-positioning
 */

'use client';

import { Box, IconButton, Divider, ToggleButtonGroup, ToggleButton, Tooltip, Paper } from '@mui/material';
import {
  FormatBold,
  FormatItalic,
  Code,
  Link,
  Visibility,
  VisibilityOff,
  ViewWeek,
  Fullscreen,
} from '@mui/icons-material';
import { useEditorStore } from '@/lib/stores/editor.store';
import { EditorMode } from '@/lib/types/editor';

interface EditorToolbarProps {
  onFormat?: (format: 'bold' | 'italic' | 'code' | 'link') => void;
  visible?: boolean;
}

export function EditorToolbar({ onFormat, visible = true }: EditorToolbarProps) {
  const { mode, setMode, toggleFocusMode, isFocusMode } = useEditorStore();

  /**
   * Handle formatting actions
   */
  const handleFormat = (formatType: 'bold' | 'italic' | 'code' | 'link') => {
    onFormat?.(formatType);
  };

  /**
   * Handle mode change
   */
  const handleModeChange = (_event: React.MouseEvent<HTMLElement>, newMode: EditorMode | null) => {
    if (newMode) {
      setMode(newMode);
    }
  };

  if (!visible) return null;

  return (
    <Paper
      elevation={3}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 0.5,
        backgroundColor: 'background.paper',
        borderRadius: 1,
      }}
    >
      {/* Text formatting */}
      <Box sx={{ display: 'flex', gap: 0.5 }}>
        <Tooltip title="Bold (Cmd+B)">
          <IconButton size="small" onClick={() => handleFormat('bold')}>
            <FormatBold fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Italic (Cmd+I)">
          <IconButton size="small" onClick={() => handleFormat('italic')}>
            <FormatItalic fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Code">
          <IconButton size="small" onClick={() => handleFormat('code')}>
            <Code fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Link (Cmd+L)">
          <IconButton size="small" onClick={() => handleFormat('link')}>
            <Link fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Divider orientation="vertical" flexItem />

      {/* View mode */}
      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={handleModeChange}
        size="small"
      >
        <ToggleButton value="edit" aria-label="edit mode">
          <Tooltip title="Edit">
            <VisibilityOff fontSize="small" />
          </Tooltip>
        </ToggleButton>

        <ToggleButton value="split" aria-label="split mode">
          <Tooltip title="Split (Cmd+\)">
            <ViewWeek fontSize="small" />
          </Tooltip>
        </ToggleButton>

        <ToggleButton value="preview" aria-label="preview mode">
          <Tooltip title="Preview (Cmd+E)">
            <Visibility fontSize="small" />
          </Tooltip>
        </ToggleButton>
      </ToggleButtonGroup>

      <Divider orientation="vertical" flexItem />

      {/* Focus mode */}
      <Tooltip title="Focus Mode (Cmd+Shift+F)">
        <IconButton
          size="small"
          onClick={toggleFocusMode}
          color={isFocusMode ? 'primary' : 'default'}
        >
          <Fullscreen fontSize="small" />
        </IconButton>
      </Tooltip>
    </Paper>
  );
}
