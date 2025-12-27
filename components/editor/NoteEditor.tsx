'use client';

import { useEffect } from 'react';
import {
  Box,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Toolbar,
  IconButton,
  Tooltip,
  Divider,
  Typography,
  Chip,
  useTheme,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ViewWeekIcon from '@mui/icons-material/ViewWeek';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import CodeIcon from '@mui/icons-material/Code';
import LinkIcon from '@mui/icons-material/Link';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import ImageIcon from '@mui/icons-material/Image';
import SaveIcon from '@mui/icons-material/Save';
import { MarkdownEditor } from './MarkdownEditor';
import { useEditorStore } from '@/lib/stores/editor.store';
import type { EditorMode } from '@/lib/types/editor';

interface NoteEditorProps {
  initialContent?: string;
  onSave?: (content: string) => void;
  autoSave?: boolean;
}

export function NoteEditor({ 
  initialContent = '', 
  onSave,
  autoSave = true 
}: NoteEditorProps) {
  const theme = useTheme();
  const { 
    content, 
    mode, 
    hasUnsavedChanges,
    setCurrentNote,
    setContent,
    setMode, 
    setSaveStatus,
    setHasUnsavedChanges,
    insertAtCursor 
  } = useEditorStore();

  // Detect OS for keyboard shortcuts display
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPod|iPad/i.test(navigator.userAgent);
  const modKey = isMac ? 'Cmd' : 'Ctrl';

  // Calculate word count
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  // Initialize content from props - use setCurrentNote to avoid triggering unsaved state
  useEffect(() => {
    // setCurrentNote properly initializes without marking as unsaved
    setCurrentNote(null, initialContent);
  }, [initialContent, setCurrentNote]);

  // Auto-save functionality
  useEffect(() => {
    if (!autoSave || !hasUnsavedChanges) return;

    const timer = setTimeout(() => {
      if (onSave) {
        onSave(content);
        setSaveStatus('saved');
        setHasUnsavedChanges(false);
      }
    }, 2000); // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(timer);
  }, [content, hasUnsavedChanges, autoSave, onSave, setSaveStatus, setHasUnsavedChanges]);

  const handleModeChange = (_event: React.MouseEvent<HTMLElement>, newMode: EditorMode | null) => {
    if (newMode !== null) {
      setMode(newMode);
    }
  };

  const handleManualSave = () => {
    if (onSave) {
      onSave(content);
      setSaveStatus('saved');
      setHasUnsavedChanges(false);
    }
  };

  // Markdown formatting helpers - insert at cursor with proper positioning
  const insertMarkdown = (before: string, after: string = '', cursorOffset?: number) => {
    insertAtCursor(before, after, cursorOffset);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Toolbar */}
      <Paper 
        elevation={0} 
        sx={{ 
          borderBottom: `1px solid ${theme.palette.divider}`,
          borderRadius: 0,
        }}
      >
        <Toolbar variant="dense" sx={{ gap: 1, minHeight: 56 }}>
          {/* View Mode Toggle */}
          <ToggleButtonGroup
            value={mode}
            exclusive
            onChange={handleModeChange}
            size="small"
            aria-label="editor mode"
          >
            <ToggleButton value="edit" aria-label="edit mode">
              <Tooltip title="Edit Mode">
                <EditIcon fontSize="small" />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value="split" aria-label="split mode">
              <Tooltip title="Split Mode">
                <ViewWeekIcon fontSize="small" />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value="preview" aria-label="preview mode">
              <Tooltip title="Preview Mode">
                <VisibilityIcon fontSize="small" />
              </Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          {/* Formatting Buttons */}
          <Tooltip title={`Bold (${modKey}+B)`}>
            <IconButton size="small" onClick={() => insertMarkdown('**', '**', 2)}>
              <FormatBoldIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={`Italic (${modKey}+I)`}>
            <IconButton size="small" onClick={() => insertMarkdown('_', '_', 1)}>
              <FormatItalicIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Code">
            <IconButton size="small" onClick={() => insertMarkdown('`', '`', 1)}>
              <CodeIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Link">
            <IconButton size="small" onClick={() => insertMarkdown('[', '](url)', 1)}>
              <LinkIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Bullet List">
            <IconButton size="small" onClick={() => insertMarkdown('\n- ')}>
              <FormatListBulletedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Image">
            <IconButton size="small" onClick={() => insertMarkdown('![alt](https://example.com/image.jpg', ')')}>
              <ImageIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Box sx={{ flexGrow: 1 }} />

          {/* Status Info */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Chip 
              label={`${wordCount} words`} 
              size="small" 
              variant="outlined"
            />
            {hasUnsavedChanges && (
              <Chip 
                label="Unsaved" 
                size="small" 
                color="warning"
                variant="outlined"
              />
            )}
            <Tooltip title={`Save (${modKey}+S)`}>
              <IconButton 
                size="small" 
                onClick={handleManualSave}
                color={hasUnsavedChanges ? 'primary' : 'default'}
              >
                <SaveIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </Paper>

      {/* Editor Content Area */}
      <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* MarkdownEditor handles all modes internally (edit/split/preview) */}
        <Box sx={{ flex: 1 }}>
          <MarkdownEditor />
        </Box>
      </Box>
    </Box>
  );
}
