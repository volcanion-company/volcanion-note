/**
 * OutlinePanel - Table of Contents from Headings
 * 
 * Auto-generates outline from markdown headings (h1-h6).
 * Features:
 * - Hierarchical display
 * - Click to scroll to heading
 * - Highlight current section
 * - Empty state when no headings
 * 
 * UX: Sticky panel, smooth scroll, visual hierarchy
 */

'use client';

import { useMemo } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Divider,
} from '@mui/material';
import { TocOutlined } from '@mui/icons-material';
import { EditorHeading } from '@/lib/types/editor';

interface OutlinePanelProps {
  content: string;
  onHeadingClick?: (lineNumber: number) => void;
}

/**
 * Parse headings from markdown content
 */
function parseHeadings(content: string): EditorHeading[] {
  const lines = content.split('\n');
  const headings: EditorHeading[] = [];
  const headingRegex = /^(#{1,6})\s+(.+)$/;

  lines.forEach((line, index) => {
    const match = line.match(headingRegex);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');

      headings.push({
        level,
        text,
        id,
        lineNumber: index + 1,
      });
    }
  });

  return headings;
}

export function OutlinePanel({ content, onHeadingClick }: OutlinePanelProps) {
  // Parse headings from content
  const headings = useMemo(() => parseHeadings(content), [content]);

  /**
   * Handle heading click - scroll to line
   */
  const handleHeadingClick = (lineNumber: number) => {
    onHeadingClick?.(lineNumber);
  };

  return (
    <Paper elevation={1} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <TocOutlined fontSize="small" color="action" />
        <Typography variant="h6">Outline</Typography>
      </Box>

      <Divider />

      {/* Heading list */}
      {headings.length === 0 ? (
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
          <TocOutlined sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            No headings yet
          </Typography>
          <Typography variant="caption" color="text.disabled">
            Add headings to see outline
          </Typography>
        </Box>
      ) : (
        <List sx={{ flex: 1, overflow: 'auto', p: 1 }}>
          {headings.map((heading, index) => (
            <ListItem key={`${heading.id}-${index}`} disablePadding>
              <ListItemButton
                onClick={() => handleHeadingClick(heading.lineNumber)}
                sx={{
                  pl: heading.level * 1.5,
                  py: 0.5,
                  borderRadius: 1,
                }}
              >
                <ListItemText
                  primary={
                    <Typography
                      variant={heading.level === 1 ? 'subtitle1' : 'body2'}
                      fontWeight={heading.level <= 2 ? 600 : 400}
                      sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {heading.text}
                    </Typography>
                  }
                  secondary={
                    <Typography
                      variant="caption"
                      color="text.disabled"
                      sx={{ fontSize: '0.65rem' }}
                    >
                      L{heading.lineNumber}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  );
}
