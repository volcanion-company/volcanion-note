/**
 * AI Assistant Demo Page
 * 
 * Demonstrates all AI features in a playground environment.
 * Use this to test AI interactions without affecting real notes.
 */

'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Chip,
  Divider,
  Alert,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CloseIcon from '@mui/icons-material/Close';
import { MarkdownEditor } from '@/components/editor/MarkdownEditor';
import { useEditorStore } from '@/lib/stores/editor.store';
import { useAIStore } from '@/lib/stores/ai.store';

const DEMO_CONTENT = `# Welcome to AI Assistant Demo

## Try These Actions:

1. **Select any text** below and watch the AI toolbar appear
2. **Click any AI action** to see the preview panel
3. **Press Tab** to accept, **Esc** to dismiss

---

## Sample Content for Testing

### Paragraph for Rewriting
This is a very long and complex sentence that could probably be written in a much more clear and concise way to make it easier for readers to understand what the author is trying to communicate.

### Text for Summarization
The Industrial Revolution was a period of major industrialization and innovation during the late 1700s and early 1800s. The Industrial Revolution began in Great Britain and quickly spread throughout the world. The American Industrial Revolution commonly referred to as the Second Industrial Revolution, started sometime between 1820 and 1870. This period saw the mechanization of agriculture and textile manufacturing and a revolution in power, including steam ships and railroads, that affected social, cultural and economic conditions.

### Concept to Explain
Quantum entanglement is a physical phenomenon that occurs when a pair or group of particles is generated, interact, or share spatial proximity in a way such that the quantum state of each particle of the pair or group cannot be described independently of the state of the others.

### Code to Explain
\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)
\`\`\`

---

## Tips

- **Rewrite**: Makes text clearer
- **Summarize**: Creates concise summary
- **Explain**: Breaks down complex concepts
- **Shorter/Longer**: Adjusts length
- **Translate**: Convert to other languages

Enjoy exploring the AI Assistant! 🚀
`;

export default function AIAssistantDemo() {
  const { setCurrentNote } = useEditorStore();
  const { 
    isSelectionToolbarOpen, 
    preview, 
    loading, 
    error, 
    reset 
  } = useAIStore();

  const [helpDialogOpen, setHelpDialogOpen] = useState(false);

  // Initialize demo content
  useState(() => {
    setCurrentNote(null, DEMO_CONTENT);
  });

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Paper 
        sx={{ 
          p: 3, 
          mb: 3, 
          background: (theme) => theme.palette.mode === 'dark' 
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <SmartToyIcon sx={{ fontSize: 48 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight={700}>
              AI Assistant Playground
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Non-intrusive, user-invoked AI assistance
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<HelpOutlineIcon />}
            onClick={() => setHelpDialogOpen(true)}
            sx={{
              color: 'white',
              borderColor: 'rgba(255,255,255,0.3)',
              '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            How to Use
          </Button>
        </Box>
      </Paper>

      {/* Status Bar */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
          <Typography variant="body2" fontWeight={600}>
            Status:
          </Typography>
          {loading.isLoading && (
            <Chip 
              label={`AI Processing: ${loading.action}`} 
              color="primary" 
              size="small" 
            />
          )}
          {isSelectionToolbarOpen && (
            <Chip 
              label="Selection Toolbar Open" 
              color="info" 
              size="small" 
            />
          )}
          {preview.isOpen && (
            <Chip 
              label="Preview Panel Open" 
              color="success" 
              size="small" 
            />
          )}
          {!loading.isLoading && !isSelectionToolbarOpen && !preview.isOpen && (
            <Chip 
              label="Idle - Select text to start" 
              color="default" 
              size="small" 
            />
          )}
          
          <Box sx={{ flexGrow: 1 }} />
          
          <Button 
            size="small" 
            variant="outlined" 
            onClick={reset}
          >
            Reset AI State
          </Button>
        </Stack>
      </Paper>

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => reset()}>
          {error}
        </Alert>
      )}

      {/* Editor */}
      <Paper 
        elevation={2}
        sx={{ 
          height: 600,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: 1,
          borderColor: 'divider',
        }}
      >
        <MarkdownEditor />
      </Paper>

      {/* Footer Tips */}
      <Paper 
        sx={{ 
          mt: 3, 
          p: 2, 
          backgroundColor: (theme) => theme.palette.mode === 'dark' 
            ? 'grey.900' 
            : 'grey.50',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          💡 <strong>Tips:</strong> This is a mock AI service for demonstration. 
          Replace <code>mockAIService()</code> in <code>ai.store.ts</code> with your real AI backend. 
          All AI interactions are non-blocking and cancellable. 
          The editor remains fully functional during AI processing.
        </Typography>
      </Paper>

      {/* Help Dialog */}
      <Dialog 
        open={helpDialogOpen} 
        onClose={() => setHelpDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <HelpOutlineIcon color="primary" />
            <Typography variant="h6">How to Use AI Assistant</Typography>
          </Box>
          <IconButton 
            size="small" 
            onClick={() => setHelpDialogOpen(false)}
            sx={{ ml: 2 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" component="div">
            <Box component="ol" sx={{ pl: 2, m: 0, '& li': { mb: 1.5 } }}>
              <li>
                <strong>Select any text</strong> in the editor below
              </li>
              <li>
                A <strong>floating toolbar</strong> will appear near your selection with AI actions
              </li>
              <li>
                <strong>Click an action</strong> (Rewrite, Summarize, Explain, etc.) to generate AI output
              </li>
              <li>
                <strong>Preview the result</strong> in the panel that appears
              </li>
              <li>
                Choose to <strong>Replace</strong> selected text, <strong>Insert</strong> below, or <strong>Cancel</strong>
              </li>
              <li>
                Press <strong>Esc</strong> at any time to dismiss dialogs
              </li>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle2" gutterBottom fontWeight={600}>
              Available AI Actions:
            </Typography>
            <Box sx={{ pl: 2 }}>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                • <strong>Rewrite</strong> - Makes text clearer and more concise
              </Typography>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                • <strong>Summarize</strong> - Creates a concise summary
              </Typography>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                • <strong>Explain</strong> - Breaks down complex concepts
              </Typography>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                • <strong>Shorter</strong> - Condenses text
              </Typography>
              <Typography variant="body2" sx={{ mb: 0.5 }}>
                • <strong>Longer</strong> - Expands with more details
              </Typography>
              <Typography variant="body2">
                • <strong>Translate</strong> - Converts to other languages
              </Typography>
            </Box>
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHelpDialogOpen(false)} variant="contained">
            Got it!
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
