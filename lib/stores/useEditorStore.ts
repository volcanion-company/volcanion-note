import { create } from 'zustand';
import type { EditorMode, EditorState } from '@/lib/types';

interface EditorStore extends EditorState {
  // Actions
  setContent: (content: string) => void;
  setMode: (mode: EditorMode) => void;
  setDirty: (isDirty: boolean) => void;
  setLastSaved: (date: Date) => void;
  setWordCount: (count: number) => void;
  setCursorPosition: (line: number, column: number) => void;
  reset: () => void;
}

const initialState: EditorState = {
  content: '',
  mode: 'split',
  isDirty: false,
  lastSaved: undefined,
  wordCount: 0,
  cursorPosition: undefined,
};

export const useEditorStore = create<EditorStore>((set) => ({
  ...initialState,

  setContent: (content) => set((state) => {
    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
    return {
      content,
      wordCount,
      isDirty: true,
    };
  }),

  setMode: (mode) => set({ mode }),

  setDirty: (isDirty) => set({ isDirty }),

  setLastSaved: (date) => set({ 
    lastSaved: date,
    isDirty: false,
  }),

  setWordCount: (count) => set({ wordCount: count }),

  setCursorPosition: (line, column) => set({ 
    cursorPosition: { line, column }
  }),

  reset: () => set(initialState),
}));
