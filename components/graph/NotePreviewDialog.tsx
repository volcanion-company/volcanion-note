/**
 * NotePreviewDialog - Preview Note Information
 * 
 * Shows note details in a modal dialog without navigating away
 */

'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  Chip,
  Box,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { GraphNode } from '@/lib/types/graph';

interface NotePreviewDialogProps {
  open: boolean;
  onClose: () => void;
  note: GraphNode | null;
}

export function NotePreviewDialog({ open, onClose, note }: NotePreviewDialogProps) {
  const router = useRouter();

  if (!note) return null;

  const handleEdit = () => {
    router.push(`/notes/${note.id}`);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="div">
            Note Preview
          </Typography>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3}>
          {/* Title */}
          <Box>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              {note.title}
            </Typography>
          </Box>

          <Divider />

          {/* Tags */}
          {note.tags.length > 0 && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Tags
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {note.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" />
                ))}
              </Stack>
            </Box>
          )}

          {/* Metadata */}
          <Box>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Metadata
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2">
                <strong>Created:</strong>{' '}
                {format(new Date(note.createdAt), 'MMM dd, yyyy HH:mm')}
              </Typography>
              <Typography variant="body2">
                <strong>Updated:</strong>{' '}
                {format(new Date(note.updatedAt), 'MMM dd, yyyy HH:mm')}
              </Typography>
              {note.weight && (
                <Typography variant="body2">
                  <strong>Weight:</strong> {note.weight.toFixed(1)}
                </Typography>
              )}
              {note.nodeShape && (
                <Typography variant="body2">
                  <strong>Shape:</strong> {note.nodeShape}
                </Typography>
              )}
            </Stack>
          </Box>

          {/* Preview note - placeholder */}
          <Box
            sx={{
              p: 2,
              borderRadius: 1,
              backgroundColor: 'action.hover',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Note content preview will appear here...
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          startIcon={<EditIcon />}
          onClick={handleEdit}
        >
          Edit Note
        </Button>
      </DialogActions>
    </Dialog>
  );
}
