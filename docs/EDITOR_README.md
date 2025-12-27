/**
 * README - Advanced Markdown Editor
 * 
 * Complete documentation for the Obsidian-like editor system.
 */

# 📝 Advanced Markdown Editor

Obsidian-like markdown editor với đầy đủ tính năng professional note-taking.

## 🎯 Features

### ✍️ Core Editor
- **Monaco Editor**: Superior code editing experience
- **3 Display Modes**: Edit, Preview, Split
- **Syntax Highlighting**: Custom tokens for wiki links và tags
- **Auto-formatting**: Lists, headings, code blocks

### 🔗 Wiki Links
- Syntax: `[[note-id]]` hoặc `[[note-id|display text]]`
- Autocomplete suggestions khi gõ `[[`
- Validation (highlight broken links)
- Create new note from broken link

### 🔙 Backlinks
- Auto-detect notes linking to current note
- Context preview with surrounding text
- Click to navigate
- Real-time updates

### 📑 Outline
- Auto-generate từ headings (h1-h6)
- Hierarchical display
- Click to scroll
- Empty state

### ⚡ Slash Commands
- Trigger với `/`
- Quick insert: code, table, mermaid, callout, etc.
- Fuzzy search
- Keyboard navigation (↑↓ Enter Esc)

### ⌨️ Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl+P` | Open note |
| `Cmd/Ctrl+K` | Command palette |
| `Cmd/Ctrl+\` | Toggle split view |
| `Cmd/Ctrl+E` | Toggle preview |
| `Cmd/Ctrl+B` | Bold text |
| `Cmd/Ctrl+I` | Italic text |
| `Cmd/Ctrl+L` | Insert link |
| `Cmd/Ctrl+Shift+F` | Focus mode |
| `Cmd/Ctrl+S` | Save note |

## 📦 Components

### Core Components

#### `MarkdownEditor.tsx`
Main editor component với Monaco.
- Custom markdown language config
- Wiki link và tag highlighting
- 3 display modes
- Theme sync với MUI

#### `EditorPreview.tsx`
Markdown renderer sử dụng remark/rehype.
- GitHub Flavored Markdown
- Code syntax highlighting
- Custom wiki link rendering
- Table support

#### `EditorToolbar.tsx`
Minimal formatting toolbar.
- Text formatting (bold, italic, code)
- Link insertion
- Mode switcher
- Focus mode toggle

### Panel Components

#### `BacklinkPanel.tsx`
Shows notes linking to current note.
- Context preview
- Click to navigate
- Empty state

#### `OutlinePanel.tsx`
Table of contents từ headings.
- Hierarchical display
- Smooth scroll
- Line numbers

#### `SlashCommand.tsx`
Inline command palette.
- 12+ templates
- Fuzzy search
- Keyboard navigation

## 🎨 State Management

### Zustand Store (`editor.store.ts`)

```typescript
interface EditorState {
  currentNoteId: string | null;
  mode: 'edit' | 'preview' | 'split';
  content: string;
  selection: EditorSelection | null;
  saveStatus: 'saved' | 'saving' | 'unsaved' | 'error';
  hasUnsavedChanges: boolean;
  isBacklinkPanelOpen: boolean;
  isOutlinePanelOpen: boolean;
  isFocusMode: boolean;
  wikiLinks: WikiLink[];
  tags: EditorTag[];
  headings: EditorHeading[];
}
```

**Actions**:
- `setCurrentNote(noteId, content)`: Load note vào editor
- `setMode(mode)`: Switch display mode
- `setContent(content)`: Update from typing
- `toggleFocusMode()`: Hide all panels

## 🔧 Hooks

### `useWikiLink(content)`
Wiki link management.
- Parse links từ content
- Validate link existence
- Autocomplete suggestions
- Create new note from link

```typescript
const { wikiLinks, invalidLinks, getSuggestions, createNoteFromLink } = useWikiLink(content);
```

### `useEditorShortcuts(options)`
Keyboard shortcuts handler.
- Cross-platform (Cmd/Ctrl)
- Customizable callbacks
- Can be disabled

```typescript
useEditorShortcuts({
  onOpenNote: () => {},
  onCommandPalette: () => {},
  onFormat: (format) => {},
  onSave: () => {},
});
```

## 🎯 Integration Example

```tsx
import { MarkdownEditor } from '@/components/editor/MarkdownEditor';
import { BacklinkPanel } from '@/components/editor/BacklinkPanel';
import { OutlinePanel } from '@/components/editor/OutlinePanel';
import { EditorToolbar } from '@/components/editor/EditorToolbar';
import { useEditorStore } from '@/lib/stores/editor.store';
import { useEditorShortcuts } from '@/lib/hooks/useEditorShortcuts';

export default function NotePage() {
  const { setCurrentNote, content, isFocusMode } = useEditorStore();
  
  useEditorShortcuts({
    onSave: handleSave,
    onOpenNote: handleOpenNote,
  });

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Main editor */}
      <Box sx={{ flex: 1 }}>
        <EditorToolbar />
        <MarkdownEditor />
      </Box>
      
      {/* Right panels (hidden in focus mode) */}
      {!isFocusMode && (
        <Box sx={{ width: 300, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <BacklinkPanel noteId={currentNoteId} />
          <OutlinePanel content={content} />
        </Box>
      )}
    </Box>
  );
}
```

## 🚀 Next Steps

### Planned Features
- [ ] AI inline completion
- [ ] Version history
- [ ] Daily notes
- [ ] Vim mode
- [ ] Plugin system
- [ ] Real-time collaboration
- [ ] Advanced search in editor
- [ ] Custom themes

### Performance Optimizations
- [x] Debounced content updates
- [x] Memoized rendering
- [ ] Virtual scrolling for large documents
- [ ] Web Worker for parsing

### Accessibility
- [x] Full keyboard navigation
- [x] ARIA labels
- [ ] Screen reader optimization
- [ ] High contrast mode

## 📚 Tech Stack

- **Next.js 14**: App Router
- **TypeScript**: Strict mode
- **Monaco Editor**: Code editor core
- **Material UI**: Component library
- **Zustand**: State management
- **React Query**: Data fetching
- **remark/rehype**: Markdown processing
- **highlight.js**: Code syntax highlighting

## 🎨 UX Principles

1. **Writing-first**: Editor chiếm 80-90% không gian
2. **Progressive disclosure**: Advanced features chỉ hiện khi cần
3. **Keyboard-first**: 90% thao tác không cần chuột
4. **Distraction-free**: Minimal chrome, focus mode
5. **Performance**: No lag, instant feedback

## 📖 References

- [Obsidian](https://obsidian.md)
- [Notion](https://notion.so)
- [VS Code](https://code.visualstudio.com)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [remark](https://remark.js.org/)
