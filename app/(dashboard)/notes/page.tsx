'use client';

import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Chip,
  Stack,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useNotes } from '@/lib/hooks/useNotes';
import { format } from 'date-fns';

export default function NotesListPage() {
  const router = useRouter();
  const { data: notesData, isLoading } = useNotes();

  const handleNoteClick = (noteId: string) => {
    router.push(`/notes/${noteId}`);
  };

  const notes = notesData?.data || [];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        All Notes
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {notes.length} notes
      </Typography>

      <List>
        {notes.map((note) => (
          <ListItem key={note.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              onClick={() => handleNoteClick(note.id)}
              sx={{
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                p: 2,
              }}
            >
              <ListItemText
                primary={
                  <Typography variant="h6" fontWeight={600}>
                    {note.title}
                  </Typography>
                }
                secondary={
                  <Box sx={{ mt: 1 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      {note.excerpt || note.content.substring(0, 150)}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                      {note.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" />
                      ))}
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      Updated {format(new Date(note.updatedAt), 'MMM dd, yyyy')}
                    </Typography>
                  </Box>
                }
                primaryTypographyProps={{ component: 'div' }}
                secondaryTypographyProps={{ component: 'div' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
