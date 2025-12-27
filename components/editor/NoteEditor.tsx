'use client';

import { useEffect, useState } from 'react';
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
import { MarkdownPreview } from './MarkdownPreview';
import { useEditorStore } from '@/lib/stores/useEditorStore';
import type { EditorMode } from '@/lib/types';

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
  const { content, mode, isDirty, wordCount, setContent, setMode, setLastSaved } = useEditorStore();
  const [localContent, setLocalContent] = useState(initialContent);

  // Initialize content
  useEffect(() => {
    setContent(initialContent);
    setLocalContent(initialContent);
  }, [initialContent, setContent]);

  // Auto-save functionality
  useEffect(() => {
    if (!autoSave || !isDirty) return;

    const timer = setTimeout(() => {
      if (onSave) {
        onSave(content);
        setLastSaved(new Date());
      }
    }, 2000); // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(timer);
  }, [content, isDirty, autoSave, onSave, setLastSaved]);

  const handleContentChange = (newContent: string) => {
    setLocalContent(newContent);
    setContent(newContent);
  };

  const handleModeChange = (_event: React.MouseEvent<HTMLElement>, newMode: EditorMode | null) => {
    if (newMode !== null) {
      setMode(newMode);
    }
  };

  const handleManualSave = () => {
    if (onSave) {
      onSave(content);
      setLastSaved(new Date());
    }
  };

  // Markdown formatting helpers
  const insertMarkdown = (before: string, after: string = '') => {
    const newContent = localContent + before + after;
    handleContentChange(newContent);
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
          <Tooltip title="Bold (Ctrl+B)">
            <IconButton size="small" onClick={() => insertMarkdown('**', '**')}>
              <FormatBoldIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Italic (Ctrl+I)">
            <IconButton size="small" onClick={() => insertMarkdown('_', '_')}>
              <FormatItalicIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Code">
            <IconButton size="small" onClick={() => insertMarkdown('`', '`')}>
              <CodeIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Link">
            <IconButton size="small" onClick={() => insertMarkdown('[', '](url)')}>
              <LinkIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Bullet List">
            <IconButton size="small" onClick={() => insertMarkdown('\n- ')}>
              <FormatListBulletedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Image">
            <IconButton size="small" onClick={() => insertMarkdown('![alt](', ')')}>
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
            {isDirty && (
              <Chip 
                label="Unsaved" 
                size="small" 
                color="warning"
                variant="outlined"
              />
            )}
            <Tooltip title="Save (Ctrl+S)">
              <IconButton 
                size="small" 
                onClick={handleManualSave}
                color={isDirty ? 'primary' : 'default'}
              >
                <SaveIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </Paper>

      {/* Editor Content Area */}
      <Box sx={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Edit Mode */}
        {mode === 'edit' && (
          <Box sx={{ flex: 1 }}>
            <MarkdownEditor 
              value={localContent}
              onChange={handleContentChange}
            />
          </Box>
        )}

        {/* Split Mode */}
        {mode === 'split' && (
          <>
            <Box sx={{ flex: 1, borderRight: `1px solid ${theme.palette.divider}` }}>
              <MarkdownEditor 
                value={localContent}
                onChange={handleContentChange}
              />
            </Box>
            <Box sx={{ flex: 1, overflow: 'auto' }}>
              <MarkdownPreview content={localContent} />
            </Box>
          </>
        )}

        {/* Preview Mode */}
        {mode === 'preview' && (
          <Box sx={{ flex: 1, overflow: 'auto' }}>
            <MarkdownPreview content={localContent} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
