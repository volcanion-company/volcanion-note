/**
 * MarkdownEditor - Core Editor Component
 * 
 * Advanced Obsidian-like Markdown editor using Monaco Editor.
 * Features:
 * - Three display modes: edit, preview, split
 * - Syntax highlighting for markdown
 * - Wiki link highlighting [[note]]
 * - Tag highlighting #tag
 * - Keyboard-first interaction
 * - Writing-first UX (minimal chrome)
 * 
 * Design decisions:
 * - Uses Monaco for superior editing experience
 * - Controlled component via editor store
 * - Performance: debounced content updates
 * - Accessibility: full keyboard navigation
 */

'use client';

import { useEffect, useRef, useCallback } from 'react';
import { Box, Paper, useTheme } from '@mui/material';
import Editor, { Monaco } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { useEditorStore } from '@/lib/stores/editor.store';
import { useAIStore } from '@/lib/stores/ai.store';
import { EditorPreview } from './EditorPreview';
import { AISelectionToolbar } from '@/components/ai/AISelectionToolbar';
import { AIPreviewPanel } from '@/components/ai/AIPreviewPanel';
import { AIInlineCompletion } from '@/components/ai/AIInlineCompletion';

/**
 * Configure Monaco Editor for Markdown
 */
function configureMonacoMarkdown(monaco: Monaco) {
  // Register markdown language configuration
  monaco.languages.setLanguageConfiguration('markdown', {
    wordPattern: /(-?\d*\.\d\w*)|([^\`\~\!\@\#\%\^\&\*\(\)\-\=\+\[\{\]\}\\\|\;\:\'\"\,\.\<\>\/\?\s]+)/g,
    onEnterRules: [
      {
        // Auto-continue lists
        beforeText: /^\s*[\-\*\+]\s+.*/,
        action: {
          indentAction: monaco.languages.IndentAction.None,
          appendText: '- ',
        },
      },
      {
        // Auto-continue numbered lists
        beforeText: /^\s*\d+\.\s+.*/,
        action: {
          indentAction: monaco.languages.IndentAction.None,
          appendText: '1. ',
        },
      },
    ],
  });

  // Define custom tokens for wiki links and tags
  monaco.languages.setMonarchTokensProvider('markdown', {
    tokenizer: {
      root: [
        // Wiki links [[note]] or [[note|display]]
        [/\[\[[^\]]*\]\]/, 'wiki-link'],
        // Tags #tag or #nested/tag
        [/#[a-zA-Z0-9_\-\/]+/, 'tag'],
        // Standard markdown tokens
        [/^#{1,6}\s.*$/, 'heading'],
        [/\*\*[^*]+\*\*/, 'strong'],
        [/\*[^*]+\*/, 'emphasis'],
        [/`[^`]+`/, 'code'],
        [/```[\s\S]*?```/, 'code-block'],
        [/\[[^\]]+\]\([^\)]+\)/, 'link'],
      ],
    },
  });

  // Define colors for custom tokens
  monaco.editor.defineTheme('markdown-theme-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'wiki-link', foreground: '6366f1', fontStyle: 'bold' },
      { token: 'tag', foreground: '10b981', fontStyle: 'italic' },
      { token: 'heading', foreground: '1e40af', fontStyle: 'bold' },
      { token: 'strong', fontStyle: 'bold' },
      { token: 'emphasis', fontStyle: 'italic' },
      { token: 'code', foreground: 'd97706', background: 'f3f4f6' },
      { token: 'link', foreground: '2563eb', fontStyle: 'underline' },
    ],
    colors: {
      'editor.background': '#ffffff',
      'editor.lineHighlightBackground': '#f9fafb',
    },
  });

  monaco.editor.defineTheme('markdown-theme-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'wiki-link', foreground: '818cf8', fontStyle: 'bold' },
      { token: 'tag', foreground: '34d399', fontStyle: 'italic' },
      { token: 'heading', foreground: '60a5fa', fontStyle: 'bold' },
      { token: 'strong', fontStyle: 'bold' },
      { token: 'emphasis', fontStyle: 'italic' },
      { token: 'code', foreground: 'fbbf24', background: '1f2937' },
      { token: 'link', foreground: '3b82f6', fontStyle: 'underline' },
    ],
    colors: {
      'editor.background': '#1e1e1e',
      'editor.lineHighlightBackground': '#2d2d2d',
    },
  });
}

export function MarkdownEditor() {
  const theme = useTheme();
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<Monaco | null>(null);
  
  const { 
    content, 
    mode, 
    setContent, 
    setSelection,
    setEditorInstance 
  } = useEditorStore();

  const { 
    openSelectionToolbar, 
    closeSelectionToolbar 
  } = useAIStore();

  /**
   * Handle Monaco editor mount
   */
  const handleEditorDidMount = useCallback(
    (editor: editor.IStandaloneCodeEditor, monaco: Monaco) => {
      editorRef.current = editor;
      monacoRef.current = monaco;

      // Configure markdown support
      configureMonacoMarkdown(monaco);

      // Set theme based on MUI theme
      const editorTheme = theme.palette.mode === 'dark' 
        ? 'markdown-theme-dark' 
        : 'markdown-theme-light';
      monaco.editor.setTheme(editorTheme);

      // Track cursor/selection changes
      editor.onDidChangeCursorSelection((e) => {
        const selection = e.selection;
        const model = editor.getModel();
        if (model) {
          const selectedText = model.getValueInRange(selection);
          setSelection({
            startLine: selection.startLineNumber,
            startColumn: selection.startColumn,
            endLine: selection.endLineNumber,
            endColumn: selection.endColumn,
            selectedText,
          });

          // Show AI toolbar if text is selected (more than 3 characters)
          if (selectedText.trim().length > 3) {
            // Use Monaco's layout info to get proper position
            const position = editor.getPosition();
            if (position) {
              // Get the DOM position of the selection start
              const domNode = editor.getDomNode();
              if (domNode) {
                const editorRect = domNode.getBoundingClientRect();
                const lineHeight = editor.getOption(monaco.editor.EditorOption.lineHeight);
                const scrollTop = editor.getScrollTop();
                
                // Calculate position relative to viewport
                const lineTop = (selection.startLineNumber - 1) * lineHeight - scrollTop;
                const top = editorRect.top + lineTop - 48; // Position above selection with offset
                const left = editorRect.left + 20; // Slight offset from left edge
                
                openSelectionToolbar(selectedText, {
                  top: Math.max(top, editorRect.top + 10), // Ensure it's not above editor
                  left: Math.max(left, editorRect.left + 10),
                });
              }
            }
          } else {
            closeSelectionToolbar();
          }
        }
      });

      // Focus editor on mount
      editor.focus();
      
      // Store editor instance for programmatic control
      setEditorInstance(editor);
    },
    [theme.palette.mode, setSelection, setEditorInstance, openSelectionToolbar, closeSelectionToolbar]
  );

  /**
   * Handle content change from editor
   */
  const handleEditorChange = useCallback(
    (value: string | undefined) => {
      if (value !== undefined) {
        setContent(value);
      }
    },
    [setContent]
  );

  /**
   * Update theme when MUI theme changes
   */
  useEffect(() => {
    if (monacoRef.current) {
      const editorTheme = theme.palette.mode === 'dark' 
        ? 'markdown-theme-dark' 
        : 'markdown-theme-light';
      monacoRef.current.editor.setTheme(editorTheme);
    }
  }, [theme.palette.mode]);

  /**
   * Render based on editor mode
   */
  const renderEditor = () => {
    switch (mode) {
      case 'preview':
        return (
          <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
            <EditorPreview content={content} />
          </Box>
        );

      case 'split':
        return (
          <Box sx={{ display: 'flex', height: '100%', gap: 1 }}>
            {/* Edit side */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Editor
                height="100%"
                language="markdown"
                value={content}
                onChange={handleEditorChange}
                onMount={handleEditorDidMount}
                options={{
                  fontSize: 14,
                  fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
                  lineHeight: 1.6,
                  wordWrap: 'on',
                  minimap: { enabled: false },
                  lineNumbers: 'on',
                  renderLineHighlight: 'all',
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorBlinking: 'smooth',
                  cursorSmoothCaretAnimation: 'on',
                  padding: { top: 16, bottom: 16 },
                  suggest: {
                    showWords: false, // Disable default word suggestions
                  },
                }}
              />
            </Box>

            {/* Preview side */}
            <Box 
              sx={{ 
                flex: 1, 
                minWidth: 0,
                overflow: 'auto',
                p: 3,
                borderLeft: 1,
                borderColor: 'divider',
              }}
            >
              <EditorPreview content={content} />
            </Box>
          </Box>
        );

      case 'edit':
      default:
        return (
          <Editor
            height="100%"
            language="markdown"
            value={content}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            options={{
              fontSize: 14,
              fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
              lineHeight: 1.6,
              wordWrap: 'on',
              minimap: { enabled: false },
              lineNumbers: 'on',
              renderLineHighlight: 'all',
              scrollBeyondLastLine: false,
              smoothScrolling: true,
              cursorBlinking: 'smooth',
              cursorSmoothCaretAnimation: 'on',
              padding: { top: 16, bottom: 16 },
              suggest: {
                showWords: false,
              },
            }}
          />
        );
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {renderEditor()}
      
      {/* AI Components - Non-intrusive overlays */}
      <AISelectionToolbar 
        onActionExecuted={() => {
          // Close toolbar after action
          closeSelectionToolbar();
        }}
      />
      <AIPreviewPanel 
        onAccept={(output, mode) => {
          if (!editorRef.current) return;
          
          const selection = editorRef.current.getSelection();
          if (!selection) return;

          if (mode === 'replace') {
            // Replace selected text
            editorRef.current.executeEdits('', [{
              range: selection,
              text: output,
              forceMoveMarkers: true,
            }]);
          } else {
            // Insert below selection
            const endPosition = selection.getEndPosition();
            editorRef.current.executeEdits('', [{
              range: {
                startLineNumber: endPosition.lineNumber,
                startColumn: endPosition.column,
                endLineNumber: endPosition.lineNumber,
                endColumn: endPosition.column,
              },
              text: '\n\n' + output,
              forceMoveMarkers: true,
            }]);
          }
          editorRef.current.focus();
        }}
        onCancel={() => {
          editorRef.current?.focus();
        }}
      />
      <AIInlineCompletion 
        editorRef={editorRef}
        onAccept={(text) => {
          if (!editorRef.current) return;
          const position = editorRef.current.getPosition();
          if (!position) return;
          
          editorRef.current.executeEdits('', [{
            range: {
              startLineNumber: position.lineNumber,
              startColumn: position.column,
              endLineNumber: position.lineNumber,
              endColumn: position.column,
            },
            text,
            forceMoveMarkers: true,
          }]);
          editorRef.current.focus();
        }}
      />
    </Paper>
  );
}
