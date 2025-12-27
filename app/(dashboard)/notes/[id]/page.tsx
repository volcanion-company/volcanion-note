'use client';

import { Box, Container, Typography } from '@mui/material';
import { NoteEditor } from '@/components/editor/NoteEditor';
import { useParams } from 'next/navigation';
import { useNote, useUpdateNote } from '@/lib/hooks/useNotes';

export default function NoteViewPage() {
  const params = useParams();
  const noteId = params.id as string;
  
  const { data: noteData, isLoading } = useNote(noteId);
  const updateNoteMutation = useUpdateNote();

  const handleSave = (content: string) => {
    if (noteId && noteData) {
      updateNoteMutation.mutate({
        id: noteId,
        updates: { content },
      });
    }
  };

  if (isLoading) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  if (!noteData) {
    return (
      <Container>
        <Typography>Note not found</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ height: 'calc(100vh - 64px)' }}>
      <NoteEditor 
        initialContent={noteData.data.content}
        onSave={handleSave}
        autoSave
      />
    </Box>
  );
}
