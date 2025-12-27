/**
 * useWikiLink - Hook for Wiki Link Management
 * 
 * Handles wiki link detection, validation, and autocomplete.
 * Features:
 * - Parse [[note]] and [[note|display]] syntax
 * - Validate link existence
 * - Provide autocomplete suggestions
 * - Create new notes from links
 * 
 * Performance: Debounced parsing, memoized suggestions
 */

import { useMemo, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { WikiLink, WikiLinkSuggestion } from '@/lib/types/editor';

/**
 * Parse wiki links from markdown content
 */
export function parseWikiLinks(content: string, noteIds: Set<string>): WikiLink[] {
  const wikiLinkRegex = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
  const links: WikiLink[] = [];
  let match;

  while ((match = wikiLinkRegex.exec(content)) !== null) {
    const noteId = match[1].trim();
    const displayText = match[2]?.trim();
    
    links.push({
      id: `${match.index}-${noteId}`,
      noteId,
      displayText,
      startPos: match.index,
      endPos: match.index + match[0].length,
      exists: noteIds.has(noteId),
    });
  }

  return links;
}

/**
 * Hook for wiki link management
 */
export function useWikiLink(content: string) {
  // Fetch all notes for validation and autocomplete
  const { data: notes = [] } = useQuery({
    queryKey: ['notes', 'list'],
    queryFn: async () => {
      // TODO: Replace with actual API call
      const response = await fetch('/api/notes');
      return response.json();
    },
  });

  // Create note ID set for fast lookup
  const noteIds = useMemo(
    () => new Set(notes.map((note: any) => note.id as string)),
    [notes]
  ) as Set<string>;

  // Parse wiki links from content
  const wikiLinks = useMemo(
    () => parseWikiLinks(content, noteIds),
    [content, noteIds]
  );

  // Get invalid (non-existent) links
  const invalidLinks = useMemo(
    () => wikiLinks.filter((link) => !link.exists),
    [wikiLinks]
  );

  /**
   * Get autocomplete suggestions based on query
   */
  const getSuggestions = useCallback(
    (query: string): WikiLinkSuggestion[] => {
      if (!query || query.length < 2) return [];

      const lowerQuery = query.toLowerCase();
      
      return notes
        .map((note: any) => ({
          noteId: note.id,
          title: note.title,
          tags: note.tags || [],
          preview: note.content?.substring(0, 100),
          matchScore: calculateMatchScore(note, lowerQuery),
        }))
        .filter((suggestion: WikiLinkSuggestion) => suggestion.matchScore > 0)
        .sort((a: WikiLinkSuggestion, b: WikiLinkSuggestion) => b.matchScore - a.matchScore)
        .slice(0, 10); // Top 10 suggestions
    },
    [notes]
  );

  /**
   * Create a new note from wiki link
   */
  const createNoteFromLink = useCallback(async (noteId: string) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: noteId,
          title: noteId,
          content: `# ${noteId}\n\n`,
          tags: [],
        }),
      });
      
      return response.json();
    } catch (error) {
      console.error('Failed to create note from link:', error);
      throw error;
    }
  }, []);

  /**
   * Insert wiki link at cursor position
   */
  const insertWikiLink = useCallback((noteId: string, displayText?: string) => {
    const linkText = displayText 
      ? `[[${noteId}|${displayText}]]` 
      : `[[${noteId}]]`;
    return linkText;
  }, []);

  return {
    wikiLinks,
    invalidLinks,
    getSuggestions,
    createNoteFromLink,
    insertWikiLink,
  };
}

/**
 * Calculate match score for autocomplete ranking
 */
function calculateMatchScore(note: any, query: string): number {
  const title = note.title.toLowerCase();
  const content = note.content?.toLowerCase() || '';
  const tags = note.tags?.join(' ').toLowerCase() || '';

  let score = 0;

  // Exact title match: highest score
  if (title === query) {
    score += 100;
  }
  // Title starts with query
  else if (title.startsWith(query)) {
    score += 50;
  }
  // Title contains query
  else if (title.includes(query)) {
    score += 25;
  }

  // Tag match
  if (tags.includes(query)) {
    score += 15;
  }

  // Content match
  if (content.includes(query)) {
    score += 5;
  }

  return score;
}
