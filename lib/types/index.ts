/**
 * Core type definitions for the Note Management System
 */

// User related types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Note related types
export interface Note {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  tags: string[];
  isPinned: boolean;
  isFavorite: boolean;
  folderId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  wordCount: number;
}

export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
  userId: string;
  noteCount: number;
}

// Graph related types
export interface GraphNode {
  id: string;
  label: string;
  type: 'note' | 'tag' | 'folder';
  data: Note | Tag | Folder;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: 'link' | 'tag' | 'parent';
}

// Editor related types
export type EditorMode = 'edit' | 'preview' | 'split';

export interface EditorState {
  content: string;
  mode: EditorMode;
  isDirty: boolean;
  lastSaved?: Date;
  wordCount: number;
  cursorPosition?: {
    line: number;
    column: number;
  };
}

// Search related types
export interface SearchFilters {
  query: string;
  tags?: string[];
  dateFrom?: Date;
  dateTo?: Date;
  folderId?: string;
  isPinned?: boolean;
  isFavorite?: boolean;
}

export interface SearchResult {
  note: Note;
  highlights: string[];
  score: number;
}

// UI State types
export type ThemeMode = 'light' | 'dark' | 'system';

export interface UIState {
  themeMode: ThemeMode;
  sidebarOpen: boolean;
  sidebarWidth: number;
  fontSize: number;
  fontFamily: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
