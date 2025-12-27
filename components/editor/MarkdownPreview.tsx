'use client';

import { Box, Paper, Typography, useTheme } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';

interface MarkdownPreviewProps {
  content: string;
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  const theme = useTheme();

  return (
    <Paper 
      elevation={0}
      sx={{ 
        height: '100%',
        overflow: 'auto',
        p: 3,
        borderRadius: 0,
        border: 'none',
        '& h1': {
          fontSize: '2rem',
          fontWeight: 600,
          mt: 0,
          mb: 2,
          color: theme.palette.text.primary,
        },
        '& h2': {
          fontSize: '1.75rem',
          fontWeight: 600,
          mt: 3,
          mb: 1.5,
          color: theme.palette.text.primary,
        },
        '& h3': {
          fontSize: '1.5rem',
          fontWeight: 600,
          mt: 2.5,
          mb: 1.25,
          color: theme.palette.text.primary,
        },
        '& h4': {
          fontSize: '1.25rem',
          fontWeight: 600,
          mt: 2,
          mb: 1,
          color: theme.palette.text.primary,
        },
        '& h5': {
          fontSize: '1.1rem',
          fontWeight: 600,
          mt: 1.75,
          mb: 0.75,
          color: theme.palette.text.primary,
        },
        '& h6': {
          fontSize: '1rem',
          fontWeight: 600,
          mt: 1.5,
          mb: 0.5,
          color: theme.palette.text.primary,
        },
        '& p': {
          fontSize: '1rem',
          lineHeight: 1.8,
          mb: 1.5,
          color: theme.palette.text.primary,
        },
        '& a': {
          color: theme.palette.primary.main,
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
        '& code': {
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', monospace",
          fontSize: '0.875rem',
          px: 0.75,
          py: 0.25,
          borderRadius: 0.5,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(255, 255, 255, 0.1)' 
            : 'rgba(0, 0, 0, 0.05)',
        },
        '& pre': {
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', monospace",
          fontSize: '0.875rem',
          p: 2,
          borderRadius: 2,
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(255, 255, 255, 0.05)' 
            : 'rgba(0, 0, 0, 0.03)',
          overflow: 'auto',
          mb: 2,
          '& code': {
            px: 0,
            py: 0,
            bgcolor: 'transparent',
          },
        },
        '& blockquote': {
          borderLeft: `4px solid ${theme.palette.primary.main}`,
          pl: 2,
          py: 0.5,
          my: 2,
          color: theme.palette.text.secondary,
          fontStyle: 'italic',
        },
        '& ul, & ol': {
          pl: 3,
          mb: 2,
        },
        '& li': {
          mb: 0.5,
          lineHeight: 1.8,
        },
        '& table': {
          width: '100%',
          borderCollapse: 'collapse',
          mb: 2,
        },
        '& th, & td': {
          border: `1px solid ${theme.palette.divider}`,
          px: 1.5,
          py: 1,
          textAlign: 'left',
        },
        '& th': {
          bgcolor: theme.palette.mode === 'dark' 
            ? 'rgba(255, 255, 255, 0.05)' 
            : 'rgba(0, 0, 0, 0.03)',
          fontWeight: 600,
        },
        '& hr': {
          border: 'none',
          borderTop: `2px solid ${theme.palette.divider}`,
          my: 3,
        },
        '& img': {
          maxWidth: '100%',
          borderRadius: 2,
          my: 2,
        },
      }}
    >
      {content ? (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeSanitize]}
        >
          {content}
        </ReactMarkdown>
      ) : (
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100%',
          color: 'text.secondary',
        }}>
          <Typography variant="body2">
            Preview will appear here...
          </Typography>
        </Box>
      )}
    </Paper>
  );
}
