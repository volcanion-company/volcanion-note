'use client';

import { Box } from '@mui/material';
import { NoteEditor } from '@/components/editor/NoteEditor';
import { useCreateNote } from '@/lib/hooks/useNotes';
import { useRouter } from 'next/navigation';

export default function NewNotePage() {
  const router = useRouter();
  const createNoteMutation = useCreateNote();

  const handleSave = async (content: string) => {
    try {
      const result = await createNoteMutation.mutateAsync({
        title: 'Untitled Note',
        content,
        excerpt: content.substring(0, 100),
        tags: [],
        isPinned: false,
        isFavorite: false,
        userId: 'user-1',
        wordCount: content.trim().split(/\s+/).filter(Boolean).length,
      });

      if (result.data) {
        router.push(`/notes/${result.data.id}`);
      }
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  };

  return (
    <Box sx={{ height: 'calc(100vh - 64px)' }}>
      <NoteEditor 
        initialContent=""
        onSave={handleSave}
        autoSave={false}
      />
    </Box>
  );
}
