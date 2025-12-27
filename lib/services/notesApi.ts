import type { Note, PaginatedResponse, ApiResponse } from '@/lib/types';
import { mockNotes } from './mockData';

/**
 * API service layer for notes
 * In production, replace these with actual API calls
 */

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const notesApi = {
  /**
   * Get all notes with optional pagination
   */
  async getNotes(page = 1, pageSize = 20): Promise<PaginatedResponse<Note>> {
    await delay(300);
    
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedNotes = mockNotes.slice(start, end);
    
    return {
      data: paginatedNotes,
      total: mockNotes.length,
      page,
      pageSize,
      hasMore: end < mockNotes.length,
    };
  },

  /**
   * Get a single note by ID
   */
  async getNote(id: string): Promise<ApiResponse<Note>> {
    await delay(200);
    
    const note = mockNotes.find(n => n.id === id);
    
    if (!note) {
      throw new Error('Note not found');
    }
    
    return {
      data: note,
      message: 'Note retrieved successfully',
    };
  },

  /**
   * Create a new note
   */
  async createNote(noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Note>> {
    await delay(300);
    
    const newNote: Note = {
      ...noteData,
      id: `note-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    mockNotes.unshift(newNote);
    
    return {
      data: newNote,
      message: 'Note created successfully',
    };
  },

  /**
   * Update an existing note
   */
  async updateNote(id: string, updates: Partial<Note>): Promise<ApiResponse<Note>> {
    await delay(300);
    
    const index = mockNotes.findIndex(n => n.id === id);
    
    if (index === -1) {
      throw new Error('Note not found');
    }
    
    mockNotes[index] = {
      ...mockNotes[index],
      ...updates,
      updatedAt: new Date(),
    };
    
    return {
      data: mockNotes[index],
      message: 'Note updated successfully',
    };
  },

  /**
   * Delete a note
   */
  async deleteNote(id: string): Promise<ApiResponse<void>> {
    await delay(300);
    
    const index = mockNotes.findIndex(n => n.id === id);
    
    if (index === -1) {
      throw new Error('Note not found');
    }
    
    mockNotes.splice(index, 1);
    
    return {
      data: undefined,
      message: 'Note deleted successfully',
    };
  },

  /**
   * Search notes
   */
  async searchNotes(query: string): Promise<ApiResponse<Note[]>> {
    await delay(400);
    
    const lowerQuery = query.toLowerCase();
    const results = mockNotes.filter(note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery) ||
      note.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
    
    return {
      data: results,
      message: `Found ${results.length} note(s)`,
    };
  },
};
