import type { Note, Tag, Folder } from '@/lib/types';

/**
 * Mock data for development and testing
 */

export const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to Volcanion Notes',
    content: `# Welcome to Volcanion Notes

This is a powerful note-taking application built with Next.js and Material UI.

## Features

- **Markdown Editor**: Full-featured markdown editor with live preview
- **Dark Mode**: Beautiful dark mode support
- **Tags & Folders**: Organize your notes efficiently
- **Search**: Fast and powerful search across all notes
- **Knowledge Graph**: Visualize connections between notes

## Getting Started

Start typing to create your first note. Use the toolbar for formatting options.

Check out [[Project Ideas]] for inspiration and [[Meeting Notes - Q1 Planning]] for our roadmap.

Happy note-taking! 📝`,
    excerpt: 'This is a powerful note-taking application built with Next.js and Material UI.',
    tags: ['welcome', 'tutorial', 'documentation'],
    isPinned: true,
    isFavorite: true,
    userId: 'user-1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    wordCount: 68,
  },
  {
    id: '2',
    title: 'Project Ideas',
    content: `# Project Ideas

## Web Development
- Build a note-taking app (current project!)
- Create a task management tool
- Design a portfolio website

## Learning Goals
- Master Next.js App Router
- Deep dive into TypeScript
- Learn more about UI/UX design

## Notes
Remember to focus on one project at a time and see it through to completion.

See [[Meeting Notes - Q1 Planning]] for implementation timeline.`,
    excerpt: 'Collection of project ideas and learning goals',
    tags: ['projects', 'ideas', 'planning'],
    isPinned: false,
    isFavorite: false,
    userId: 'user-1',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-20'),
    wordCount: 52,
  },
  {
    id: '3',
    title: 'Meeting Notes - Q1 Planning',
    content: `# Q1 Planning Meeting

**Date**: January 20, 2024
**Attendees**: Team leads

## Action Items
- [ ] Finalize roadmap
- [ ] Assign tasks
- [ ] Set up sprints

## Key Decisions
- Focus on core features first
- Launch MVP by end of Q1
- Regular weekly syncs

Related: [[Project Ideas]] and [[Welcome to Volcanion Notes]]`,
    excerpt: 'Q1 planning meeting notes with action items',
    tags: ['meetings', 'planning', 'documentation'],
    isPinned: true,
    isFavorite: false,
    userId: 'user-1',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    wordCount: 45,
  },
];

export const mockTags: Tag[] = [
  {
    id: '1',
    name: 'welcome',
    color: '#3f51b5',
    userId: 'user-1',
    noteCount: 1,
  },
  {
    id: '2',
    name: 'tutorial',
    color: '#2196f3',
    userId: 'user-1',
    noteCount: 1,
  },
  {
    id: '3',
    name: 'projects',
    color: '#4caf50',
    userId: 'user-1',
    noteCount: 1,
  },
  {
    id: '4',
    name: 'ideas',
    color: '#ff9800',
    userId: 'user-1',
    noteCount: 1,
  },
  {
    id: '5',
    name: 'meetings',
    color: '#f44336',
    userId: 'user-1',
    noteCount: 1,
  },
  {
    id: '6',
    name: 'planning',
    color: '#9c27b0',
    userId: 'user-1',
    noteCount: 1,
  },
];

export const mockFolders: Folder[] = [
  {
    id: '1',
    name: 'Personal',
    userId: 'user-1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Work',
    userId: 'user-1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Projects',
    parentId: '1',
    userId: 'user-1',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
];
