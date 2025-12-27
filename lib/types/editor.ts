/**
 * Editor Type Definitions
 * 
 * Core types for the Obsidian-like Markdown Editor system.
 * Follows strict TypeScript conventions and separation of concerns.
 */

/**
 * Editor display modes
 * - edit: Raw markdown with syntax highlighting
 * - preview: Rendered markdown view
 * - split: Side-by-side edit and preview
 */
export type EditorMode = 'edit' | 'preview' | 'split';

/**
 * Editor theme preference
 */
export type EditorTheme = 'light' | 'dark' | 'auto';

/**
 * Wiki link format: [[note-id]] or [[note-id|display text]]
 */
export interface WikiLink {
  id: string;
  noteId: string;
  displayText?: string;
  startPos: number;
  endPos: number;
  exists: boolean; // Whether the linked note exists
}

/**
 * Backlink represents a reference from another note
 */
export interface Backlink {
  noteId: string;
  noteTitle: string;
  context: string; // Surrounding text for preview
  lineNumber: number;
  createdAt: string;
}

/**
 * Tag in markdown format: #tag or #nested/tag
 */
export interface EditorTag {
  tag: string;
  startPos: number;
  endPos: number;
  noteCount?: number; // How many notes share this tag
}

/**
 * Heading for outline generation
 */
export interface EditorHeading {
  level: number; // 1-6 for h1-h6
  text: string;
  id: string; // Generated anchor ID
  lineNumber: number;
}

/**
 * Cursor position and selection
 */
export interface EditorSelection {
  startLine: number;
  startColumn: number;
  endLine: number;
  endColumn: number;
  selectedText: string;
}

/**
 * Autosave status
 */
export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

/**
 * Editor state managed by Zustand
 */
export interface EditorState {
  // Current note being edited
  currentNoteId: string | null;
  
  // Editor mode
  mode: EditorMode;
  
  // Editor content (controlled)
  content: string;
  
  // Cursor/selection state
  selection: EditorSelection | null;
  
  // Save state
  saveStatus: SaveStatus;
  hasUnsavedChanges: boolean;
  
  // Panels visibility
  isBacklinkPanelOpen: boolean;
  isOutlinePanelOpen: boolean;
  
  // Focus mode (hide all sidebars)
  isFocusMode: boolean;
  
  // Detected elements in current content
  wikiLinks: WikiLink[];
  tags: EditorTag[];
  headings: EditorHeading[];
  
  // Monaco editor instance (for programmatic control)
  editorInstance: any | null;
  
  // Actions
  setCurrentNote: (noteId: string | null, content: string) => void;
  setMode: (mode: EditorMode) => void;
  setContent: (content: string) => void;
  setSelection: (selection: EditorSelection | null) => void;
  setSaveStatus: (status: SaveStatus) => void;
  setHasUnsavedChanges: (hasChanges: boolean) => void;
  toggleBacklinkPanel: () => void;
  toggleOutlinePanel: () => void;
  toggleFocusMode: () => void;
  updateWikiLinks: (links: WikiLink[]) => void;
  updateTags: (tags: EditorTag[]) => void;
  updateHeadings: (headings: EditorHeading[]) => void;
  setEditorInstance: (instance: any) => void;
  insertAtCursor: (before: string, after: string, cursorOffset?: number) => void;
  reset: () => void;
}

/**
 * Slash command item
 */
export interface SlashCommand {
  id: string;
  label: string;
  description: string;
  icon: string; // Emoji or icon name
  keywords: string[]; // For search
  insertText: string; // Template to insert
  cursorOffset?: number; // Where to place cursor after insert
}

/**
 * Command palette item (Cmd+K)
 */
export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  shortcut?: string;
  category: 'editor' | 'navigation' | 'formatting' | 'view';
  action: () => void;
}

/**
 * Autocomplete suggestion for wiki links
 */
export interface WikiLinkSuggestion {
  noteId: string;
  title: string;
  tags: string[];
  preview?: string; // First few lines
  matchScore: number; // For ranking
}

/**
 * Editor configuration
 */
export interface EditorConfig {
  // Typography
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
  
  // Behavior
  autosaveDelay: number; // ms
  enableVimMode: boolean;
  enableSpellCheck: boolean;
  
  // Appearance
  showLineNumbers: boolean;
  highlightActiveLine: boolean;
  wordWrap: boolean;
  
  // Extensions
  enableAICompletion: boolean; // Future
}

/**
 * AI completion suggestion (placeholder for future)
 */
export interface AICompletionSuggestion {
  text: string;
  confidence: number;
  trigger: 'manual' | 'auto';
}

/**
 * Note data structure for editor
 */
export interface EditorNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  version?: number; // For versioning
}

/**
 * Editor keyboard shortcut
 */
export interface EditorShortcut {
  key: string;
  command: string;
  description: string;
  when?: string; // Context when active
}

/**
 * Default keyboard shortcuts (configurable)
 */
export const DEFAULT_SHORTCUTS: EditorShortcut[] = [
  { key: 'mod+p', command: 'openNote', description: 'Open note' },
  { key: 'mod+k', command: 'commandPalette', description: 'Command palette' },
  { key: 'mod+\\', command: 'toggleSplit', description: 'Toggle split view' },
  { key: 'mod+e', command: 'togglePreview', description: 'Toggle preview' },
  { key: 'mod+b', command: 'bold', description: 'Bold text' },
  { key: 'mod+i', command: 'italic', description: 'Italic text' },
  { key: 'mod+l', command: 'link', description: 'Insert link' },
  { key: 'mod+shift+f', command: 'focusMode', description: 'Focus mode' },
  { key: 'mod+s', command: 'save', description: 'Save note' },
  { key: 'escape', command: 'closePanel', description: 'Close panel', when: 'panelOpen' },
];
