/**
 * Editor Store - Zustand State Management
 * 
 * Manages the complete state of the Markdown Editor including:
 * - Current note and content
 * - Editor mode (edit/preview/split)
 * - Panels visibility
 * - Detected elements (wiki links, tags, headings)
 * - Save status
 * 
 * Design principle: Editor state is separate from note data fetching.
 * This store manages UI state only.
 */

import { create } from 'zustand';
import { 
  EditorState, 
  EditorMode, 
  EditorSelection, 
  SaveStatus,
  WikiLink,
  EditorTag,
  EditorHeading,
} from '@/lib/types/editor';

/**
 * Initial editor state
 */
const initialState = {
  currentNoteId: null as string | null,
  mode: 'edit' as EditorMode,
  content: '',
  selection: null as EditorSelection | null,
  saveStatus: 'saved' as SaveStatus,
  hasUnsavedChanges: false,
  isBacklinkPanelOpen: true,
  isOutlinePanelOpen: true,
  isFocusMode: false,
  wikiLinks: [] as WikiLink[],
  tags: [] as EditorTag[],
  headings: [] as EditorHeading[],
  editorInstance: null as any,
};

/**
 * Editor Store Hook
 */
export const useEditorStore = create<EditorState>((set) => ({
  ...initialState,

  // Set current note being edited
  setCurrentNote: (noteId, content) =>
    set({
      currentNoteId: noteId,
      content,
      hasUnsavedChanges: false,
      saveStatus: 'saved',
      selection: null,
    }),

  // Change editor display mode
  setMode: (mode) => set({ mode }),

  // Update editor content (from user typing)
  setContent: (content) =>
    set({
      content,
      hasUnsavedChanges: true,
      saveStatus: 'unsaved',
    }),

  // Update cursor/selection position
  setSelection: (selection) => set({ selection }),

  // Update save status
  setSaveStatus: (status) => set({ saveStatus: status }),

  // Set unsaved changes flag
  setHasUnsavedChanges: (hasChanges) =>
    set({
      hasUnsavedChanges: hasChanges,
      saveStatus: hasChanges ? 'unsaved' : 'saved',
    }),

  // Toggle backlink panel visibility
  toggleBacklinkPanel: () =>
    set((state) => ({
      isBacklinkPanelOpen: !state.isBacklinkPanelOpen,
    })),

  // Toggle outline panel visibility
  toggleOutlinePanel: () =>
    set((state) => ({
      isOutlinePanelOpen: !state.isOutlinePanelOpen,
    })),

  // Toggle focus mode (hides all panels)
  toggleFocusMode: () =>
    set((state) => ({
      isFocusMode: !state.isFocusMode,
      isBacklinkPanelOpen: state.isFocusMode ? true : false,
      isOutlinePanelOpen: state.isFocusMode ? true : false,
    })),

  // Update detected wiki links
  updateWikiLinks: (links) => set({ wikiLinks: links }),

  // Update detected tags
  updateTags: (tags) => set({ tags }),

  // Update detected headings
  updateHeadings: (headings) => set({ headings }),
  // Set Monaco editor instance
  setEditorInstance: (instance) => set({ editorInstance: instance }),

  // Insert text at cursor position with cursor offset
  insertAtCursor: (before, after, cursorOffset) => {
    const state = useEditorStore.getState();
    const editor = state.editorInstance;
    
    if (!editor) {
      // Fallback: append to end
      const newContent = state.content + before + after;
      set({ content: newContent, hasUnsavedChanges: true, saveStatus: 'unsaved' });
      return;
    }

    const selection = editor.getSelection();
    const position = selection?.getStartPosition();
    
    if (!position) return;

    const text = before + after;
    const range = {
      startLineNumber: position.lineNumber,
      startColumn: position.column,
      endLineNumber: position.lineNumber,
      endColumn: position.column,
    };

    // Insert text
    editor.executeEdits('', [{
      range,
      text,
      forceMoveMarkers: true,
    }]);

    // Set cursor position (default: middle of before/after)
    const offset = cursorOffset ?? before.length;
    const newPosition = {
      lineNumber: position.lineNumber,
      column: position.column + offset,
    };
    editor.setPosition(newPosition);
    editor.focus();
  },
  // Reset to initial state
  reset: () => set(initialState),
}));
