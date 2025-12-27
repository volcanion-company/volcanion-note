/**
 * SlashCommand - Inline Command Palette
 * 
 * Triggered by typing '/' in the editor.
 * Features:
 * - Quick insert templates (code, table, mermaid, etc.)
 * - Fuzzy search
 * - Keyboard navigation
 * - No modal overlay
 * 
 * UX: Inline, fast, dismissible with Esc
 */

'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { SlashCommand as SlashCommandType } from '@/lib/types/editor';

interface SlashCommandProps {
  onSelect: (command: SlashCommandType) => void;
  onDismiss: () => void;
  visible: boolean;
  position?: { x: number; y: number };
}

/**
 * Available slash commands
 */
const COMMANDS: SlashCommandType[] = [
  {
    id: 'code',
    label: 'Code Block',
    description: 'Insert a code block',
    icon: '💻',
    keywords: ['code', 'snippet', 'programming'],
    insertText: '```javascript\n\n```',
    cursorOffset: -4,
  },
  {
    id: 'table',
    label: 'Table',
    description: 'Insert a markdown table',
    icon: '📊',
    keywords: ['table', 'grid', 'data'],
    insertText: '| Column 1 | Column 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |',
  },
  {
    id: 'mermaid',
    label: 'Mermaid Diagram',
    description: 'Insert a mermaid diagram',
    icon: '🐠',
    keywords: ['mermaid', 'diagram', 'flowchart', 'graph'],
    insertText: '```mermaid\ngraph TD\n  A[Start] --> B[End]\n```',
  },
  {
    id: 'callout',
    label: 'Callout',
    description: 'Insert a callout/alert box',
    icon: '💡',
    keywords: ['callout', 'alert', 'note', 'warning'],
    insertText: '> [!NOTE]\n> Important information',
  },
  {
    id: 'quote',
    label: 'Quote',
    description: 'Insert a blockquote',
    icon: '💬',
    keywords: ['quote', 'blockquote', 'citation'],
    insertText: '> ',
  },
  {
    id: 'heading1',
    label: 'Heading 1',
    description: 'Large heading',
    icon: '#️⃣',
    keywords: ['h1', 'heading', 'title'],
    insertText: '# ',
  },
  {
    id: 'heading2',
    label: 'Heading 2',
    description: 'Medium heading',
    icon: '#️⃣',
    keywords: ['h2', 'heading', 'subtitle'],
    insertText: '## ',
  },
  {
    id: 'heading3',
    label: 'Heading 3',
    description: 'Small heading',
    icon: '#️⃣',
    keywords: ['h3', 'heading'],
    insertText: '### ',
  },
  {
    id: 'list-bullet',
    label: 'Bullet List',
    description: 'Unordered list',
    icon: '•',
    keywords: ['list', 'bullet', 'ul'],
    insertText: '- ',
  },
  {
    id: 'list-number',
    label: 'Numbered List',
    description: 'Ordered list',
    icon: '1️⃣',
    keywords: ['list', 'number', 'ol', 'ordered'],
    insertText: '1. ',
  },
  {
    id: 'task',
    label: 'Task List',
    description: 'Checkbox list',
    icon: '☑️',
    keywords: ['task', 'todo', 'checkbox'],
    insertText: '- [ ] ',
  },
  {
    id: 'divider',
    label: 'Divider',
    description: 'Horizontal rule',
    icon: '➖',
    keywords: ['divider', 'hr', 'line', 'separator'],
    insertText: '\n---\n',
  },
];

export function SlashCommand({ onSelect, onDismiss, visible, position }: SlashCommandProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  /**
   * Filter commands based on query
   */
  const filteredCommands = useMemo(() => {
    if (!query) return COMMANDS;

    const lowerQuery = query.toLowerCase();
    return COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(lowerQuery) ||
        cmd.keywords.some((keyword) => keyword.includes(lowerQuery))
    );
  }, [query]);

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
          break;

        case 'ArrowUp':
          event.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
          break;

        case 'Enter':
          event.preventDefault();
          if (filteredCommands[selectedIndex]) {
            onSelect(filteredCommands[selectedIndex]);
            setQuery('');
          }
          break;

        case 'Escape':
          event.preventDefault();
          onDismiss();
          setQuery('');
          break;

        default:
          break;
      }
    },
    [filteredCommands, selectedIndex, onSelect, onDismiss]
  );

  /**
   * Handle command selection
   */
  const handleSelect = (command: SlashCommandType) => {
    onSelect(command);
    setQuery('');
  };

  /**
   * Reset selection when filtered list changes
   */
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredCommands]);

  if (!visible) return null;

  return (
    <Paper
      elevation={8}
      sx={{
        position: 'absolute',
        left: position?.x || 0,
        top: position?.y || 0,
        width: 320,
        maxHeight: 400,
        zIndex: 1300,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Search input */}
      <Box sx={{ p: 1.5, pb: 1 }}>
        <TextField
          autoFocus
          fullWidth
          size="small"
          placeholder="Search commands..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          variant="outlined"
        />
      </Box>

      {/* Command list */}
      <List
        sx={{
          flex: 1,
          overflow: 'auto',
          maxHeight: 350,
          p: 0.5,
        }}
      >
        {filteredCommands.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              No commands found
            </Typography>
          </Box>
        ) : (
          filteredCommands.map((command, index) => (
            <ListItem key={command.id} disablePadding>
              <ListItemButton
                selected={index === selectedIndex}
                onClick={() => handleSelect(command)}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Typography fontSize="1.25rem">{command.icon}</Typography>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={500}>
                      {command.label}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="text.secondary">
                      {command.description}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))
        )}
      </List>

      {/* Footer hint */}
      <Box
        sx={{
          p: 1,
          borderTop: 1,
          borderColor: 'divider',
          backgroundColor: 'action.hover',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          ↑↓ Navigate • Enter Select • Esc Dismiss
        </Typography>
      </Box>
    </Paper>
  );
}
