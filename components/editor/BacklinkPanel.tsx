/**
 * BacklinkPanel - Displays notes linking to current note
 * 
 * Shows all notes that contain wiki links pointing to the current note.
 * Features:
 * - List of backlinks with note title
 * - Context preview (surrounding text)
 * - Click to navigate
 * - Empty state when no backlinks
 * 
 * UX: Collapsible panel, updates automatically when notes change
 */

'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Divider,
  Chip,
} from '@mui/material';
import { LinkOutlined } from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { Backlink } from '@/lib/types/editor';

interface BacklinkPanelProps {
  noteId: string | null;
}

/**
 * Extract backlinks from all notes
 */
function extractBacklinks(noteId: string, allNotes: any[]): Backlink[] {
  if (!noteId) return [];

  const backlinks: Backlink[] = [];
  const wikiLinkRegex = new RegExp(`\\[\\[${noteId}(?:\\|[^\\]]+)?\\]\\]`, 'g');

  allNotes.forEach((note) => {
    if (note.id === noteId) return; // Skip self-references

    const content = note.content || '';
    const lines = content.split('\n');

    lines.forEach((line: string, lineIndex: number) => {
      if (wikiLinkRegex.test(line)) {
        // Extract context (surrounding text)
        const contextStart = Math.max(0, lineIndex - 1);
        const contextEnd = Math.min(lines.length, lineIndex + 2);
        const context = lines.slice(contextStart, contextEnd).join('\n');

        backlinks.push({
          noteId: note.id,
          noteTitle: note.title,
          context,
          lineNumber: lineIndex + 1,
          createdAt: note.createdAt,
        });
      }
    });
  });

  return backlinks.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function BacklinkPanel({ noteId }: BacklinkPanelProps) {
  const router = useRouter();

  // Fetch all notes to find backlinks
  const { data: notes = [] } = useQuery({
    queryKey: ['notes', 'list'],
    queryFn: async () => {
      const response = await fetch('/api/notes');
      return response.json();
    },
  });

  // Extract backlinks
  const backlinks = useMemo(
    () => extractBacklinks(noteId || '', notes),
    [noteId, notes]
  );

  /**
   * Navigate to linked note
   */
  const handleBacklinkClick = (backlinkNoteId: string) => {
    router.push(`/notes/${backlinkNoteId}`);
  };

  if (!noteId) {
    return (
      <Paper
        elevation={1}
        sx={{
          height: '100%',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No note selected
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <LinkOutlined fontSize="small" color="action" />
        <Typography variant="h6" sx={{ flex: 1 }}>
          Backlinks
        </Typography>
        <Chip label={backlinks.length} size="small" color="primary" variant="outlined" />
      </Box>

      <Divider />

      {/* Backlink list */}
      {backlinks.length === 0 ? (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3,
            textAlign: 'center',
          }}
        >
          <LinkOutlined sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            No backlinks yet
          </Typography>
          <Typography variant="caption" color="text.disabled">
            Other notes linking here will appear here
          </Typography>
        </Box>
      ) : (
        <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
          {backlinks.map((backlink, index) => (
            <Box key={`${backlink.noteId}-${index}`}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleBacklinkClick(backlink.noteId)}
                  sx={{ py: 2 }}
                >
                  <ListItemText
                    primary={
                      <Typography variant="subtitle2" fontWeight={600}>
                        {backlink.noteTitle}
                      </Typography>
                    }
                    secondary={
                      <Box>
                        <Typography
                          variant="caption"
                          color="text.disabled"
                          sx={{ display: 'block', mb: 0.5 }}
                        >
                          Line {backlink.lineNumber}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                            backgroundColor: 'action.hover',
                            p: 0.5,
                            borderRadius: 0.5,
                            mt: 0.5,
                          }}
                        >
                          {backlink.context}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItemButton>
              </ListItem>
              {index < backlinks.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
      )}
    </Paper>
  );
}
