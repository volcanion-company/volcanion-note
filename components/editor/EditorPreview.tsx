/**
 * EditorPreview - Markdown Preview Component
 * 
 * Renders markdown content using remark/rehype pipeline.
 * Features:
 * - GitHub Flavored Markdown
 * - Syntax highlighting for code blocks
 * - Wiki link rendering
 * - Tag rendering
 * - Table support
 * - Task lists
 * 
 * Performance: Memoized rendering, only re-render on content change
 */

'use client';

import { useMemo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

interface EditorPreviewProps {
  content: string;
}

/**
 * Custom markdown components for wiki links and tags
 */
function useMarkdownComponents() {
  const theme = useTheme();

  return useMemo(
    () => ({
      // Headings with anchor links
      h1: ({ children, ...props }: any) => (
        <Typography variant="h3" component="h1" gutterBottom {...props}>
          {children}
        </Typography>
      ),
      h2: ({ children, ...props }: any) => (
        <Typography variant="h4" component="h2" gutterBottom {...props}>
          {children}
        </Typography>
      ),
      h3: ({ children, ...props }: any) => (
        <Typography variant="h5" component="h3" gutterBottom {...props}>
          {children}
        </Typography>
      ),
      h4: ({ children, ...props }: any) => (
        <Typography variant="h6" component="h4" gutterBottom {...props}>
          {children}
        </Typography>
      ),
      
      // Paragraphs
      p: ({ children, ...props }: any) => (
        <Typography variant="body1" paragraph {...props}>
          {children}
        </Typography>
      ),

      // Pre blocks (code blocks wrapper) - override to prevent nesting in <p>
      pre: ({ children, ...props }: any) => (
        <Box
          component="pre"
          sx={{
            backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.50',
            p: 2,
            borderRadius: 1,
            overflow: 'auto',
            border: 1,
            borderColor: 'divider',
            my: 2,
            fontFamily: 'monospace',
          }}
          {...props}
        >
          {children}
        </Box>
      ),

      // Code blocks
      code: ({ inline, className, children, ...props }: any) => {
        if (inline) {
          return (
            <Box
              component="code"
              sx={{
                backgroundColor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                color: theme.palette.mode === 'dark' ? 'warning.light' : 'warning.dark',
                px: 0.5,
                py: 0.25,
                borderRadius: 0.5,
                fontSize: '0.875em',
                fontFamily: 'monospace',
              }}
              {...props}
            >
              {children}
            </Box>
          );
        }
        // For block code, just return <code> - <pre> is handled by pre component above
        return (
          <Box
            component="code"
            sx={{
              fontFamily: 'monospace',
            }}
            className={className}
            {...props}
          >
            {children}
          </Box>
        );
      },

      // Blockquotes
      blockquote: ({ children, ...props }: any) => (
        <Box
          component="blockquote"
          sx={{
            borderLeft: 4,
            borderColor: 'primary.main',
            pl: 2,
            py: 0.5,
            my: 2,
            fontStyle: 'italic',
            color: 'text.secondary',
          }}
          {...props}
        >
          {children}
        </Box>
      ),

      // Links (will be enhanced for wiki links)
      a: ({ href, children, ...props }: any) => {
        // Check if it's a wiki link pattern
        const isWikiLink = href?.startsWith('[[') && href?.endsWith(']]');
        
        if (isWikiLink) {
          const noteId = href.slice(2, -2);
          return (
            <Box
              component="a"
              href={`/notes/${noteId}`}
              sx={{
                color: 'primary.main',
                textDecoration: 'none',
                fontWeight: 600,
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
              {...props}
            >
              {children}
            </Box>
          );
        }

        return (
          <Box
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: 'primary.main',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
            {...props}
          >
            {children}
          </Box>
        );
      },

      // Images - handle empty src
      img: ({ src, alt, ...props }: any) => {
        // Don't render if src is empty
        if (!src || src.trim() === '') {
          return (
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                px: 1.5,
                py: 0.5,
                backgroundColor: 'action.hover',
                borderRadius: 1,
                border: 1,
                borderColor: 'divider',
                color: 'text.secondary',
                fontSize: '0.875em',
                fontStyle: 'italic',
              }}
            >
              {alt || 'Image placeholder - add URL'}
            </Box>
          );
        }

        return (
          <Box
            component="img"
            src={src}
            alt={alt}
            sx={{
              maxWidth: '100%',
              height: 'auto',
              borderRadius: 1,
              my: 2,
            }}
            {...props}
          />
        );
      },

      // Tables
      table: ({ children, ...props }: any) => (
        <Box
          component="table"
          sx={{
            width: '100%',
            borderCollapse: 'collapse',
            my: 2,
            border: 1,
            borderColor: 'divider',
          }}
          {...props}
        >
          {children}
        </Box>
      ),
      th: ({ children, ...props }: any) => (
        <Box
          component="th"
          sx={{
            p: 1.5,
            textAlign: 'left',
            backgroundColor: 'action.hover',
            borderBottom: 2,
            borderColor: 'divider',
            fontWeight: 600,
          }}
          {...props}
        >
          {children}
        </Box>
      ),
      td: ({ children, ...props }: any) => (
        <Box
          component="td"
          sx={{
            p: 1.5,
            borderBottom: 1,
            borderColor: 'divider',
          }}
          {...props}
        >
          {children}
        </Box>
      ),

      // Lists
      ul: ({ children, ...props }: any) => (
        <Box component="ul" sx={{ pl: 4, my: 2 }} {...props}>
          {children}
        </Box>
      ),
      ol: ({ children, ...props }: any) => (
        <Box component="ol" sx={{ pl: 4, my: 2 }} {...props}>
          {children}
        </Box>
      ),
      li: ({ children, ...props }: any) => (
        <Box component="li" sx={{ mb: 0.5 }} {...props}>
          {children}
        </Box>
      ),

      // Horizontal rule
      hr: (props: any) => (
        <Box
          component="hr"
          sx={{
            border: 'none',
            borderTop: 1,
            borderColor: 'divider',
            my: 3,
          }}
          {...props}
        />
      ),
    }),
    [theme]
  );
}

/**
 * Pre-process content to handle wiki links and tags
 */
function preprocessMarkdown(content: string): string {
  // Convert wiki links [[note]] to markdown links
  let processed = content.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (match, noteId, displayText) => {
      const text = displayText || noteId;
      return `[${text}]([[${noteId}]])`;
    }
  );

  // Convert tags to styled spans (will be handled by rehype-raw)
  processed = processed.replace(
    /(^|\s)(#[a-zA-Z0-9_\-\/]+)/g,
    (match, space, tag) => {
      return `${space}<span class="editor-tag" data-tag="${tag}">${tag}</span>`;
    }
  );

  return processed;
}

export function EditorPreview({ content }: EditorPreviewProps) {
  const components = useMarkdownComponents();
  
  // Pre-process markdown for custom syntax
  const processedContent = useMemo(() => preprocessMarkdown(content), [content]);

  return (
    <Box
      sx={{
        maxWidth: '65ch', // Optimal reading width
        mx: 'auto',
        '& .editor-tag': {
          color: 'success.main',
          fontStyle: 'italic',
          cursor: 'pointer',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
        // Task list styling
        '& input[type="checkbox"]': {
          mr: 1,
        },
        // Code block styling
        '& pre code': {
          fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
          fontSize: '0.875rem',
        },
      }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {processedContent}
      </ReactMarkdown>
    </Box>
  );
}
