import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '@/lib/services/notesApi';
import type { Note } from '@/lib/types';

/**
 * React Query hooks for notes management
 */

// Query keys
export const notesKeys = {
  all: ['notes'] as const,
  lists: () => [...notesKeys.all, 'list'] as const,
  list: (page: number, pageSize: number) => [...notesKeys.lists(), page, pageSize] as const,
  details: () => [...notesKeys.all, 'detail'] as const,
  detail: (id: string) => [...notesKeys.details(), id] as const,
  search: (query: string) => [...notesKeys.all, 'search', query] as const,
};

/**
 * Hook to fetch all notes
 */
export const useNotes = (page = 1, pageSize = 20) => {
  return useQuery({
    queryKey: notesKeys.list(page, pageSize),
    queryFn: () => notesApi.getNotes(page, pageSize),
  });
};

/**
 * Hook to fetch a single note
 */
export const useNote = (id: string) => {
  return useQuery({
    queryKey: notesKeys.detail(id),
    queryFn: () => notesApi.getNote(id),
    enabled: !!id,
  });
};

/**
 * Hook to search notes
 */
export const useSearchNotes = (query: string) => {
  return useQuery({
    queryKey: notesKeys.search(query),
    queryFn: () => notesApi.searchNotes(query),
    enabled: query.length > 0,
  });
};

/**
 * Hook to create a new note
 */
export const useCreateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) =>
      notesApi.createNote(noteData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
    },
  });
};

/**
 * Hook to update a note
 */
export const useUpdateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Note> }) =>
      notesApi.updateNote(id, updates),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notesKeys.detail(data.data.id) });
    },
  });
};

/**
 * Hook to delete a note
 */
export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notesApi.deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
    },
  });
};
