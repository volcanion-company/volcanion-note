'use client';

import dynamic from 'next/dynamic';
import { Box, Paper, Skeleton, useTheme } from '@mui/material';
import type { EditorProps } from '@monaco-editor/react';

// Dynamically import Monaco Editor to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <Box sx={{ p: 2 }}>
      <Skeleton variant="rectangular" height={400} />
    </Box>
  ),
});

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string | number;
  readOnly?: boolean;
}

export function MarkdownEditor({ 
  value, 
  onChange, 
  height = '100%',
  readOnly = false 
}: MarkdownEditorProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const handleEditorChange: EditorProps['onChange'] = (newValue) => {
    if (newValue !== undefined) {
      onChange(newValue);
    }
  };

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        height: '100%',
        overflow: 'hidden',
        borderRadius: 0,
        border: 'none',
      }}
    >
      <MonacoEditor
        height={height}
        defaultLanguage="markdown"
        value={value}
        onChange={handleEditorChange}
        theme={isDark ? 'vs-dark' : 'light'}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 16,
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', 'Courier New', monospace",
          lineNumbers: 'on',
          wordWrap: 'on',
          wrappingIndent: 'same',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 16, bottom: 16 },
          lineDecorationsWidth: 10,
          lineNumbersMinChars: 3,
          glyphMargin: false,
          folding: true,
          links: true,
          renderLineHighlight: 'line',
          scrollbar: {
            vertical: 'visible',
            horizontal: 'visible',
            useShadows: false,
            verticalScrollbarSize: 10,
            horizontalScrollbarSize: 10,
          },
        }}
      />
    </Paper>
  );
}
