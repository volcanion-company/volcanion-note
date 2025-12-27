# 🏗️ Volcanion Notes - Architecture Documentation

## Tổng quan kiến trúc

Volcanion Notes được xây dựng theo kiến trúc **Clean Architecture** và **Feature-based Organization**, tối ưu cho maintainability và scalability.

## 📐 Nguyên tắc thiết kế

### 1. Separation of Concerns
- **UI Layer** (components) - Chỉ quan tâm đến hiển thị
- **Business Logic Layer** (hooks, stores) - Xử lý logic ứng dụng
- **Data Layer** (services, API) - Giao tiếp với backend

### 2. Type Safety
- 100% TypeScript với strict mode
- Không sử dụng `any` type
- Interface và Type được định nghĩa rõ ràng trong `lib/types`

### 3. Component Design
- **Atomic Design Pattern**
  - Atoms: Button, Input (MUI components)
  - Molecules: SearchDialog, MarkdownEditor
  - Organisms: NoteEditor, Sidebar
  - Templates: AppShell
  - Pages: Dashboard, Notes

### 4. State Management Strategy

```
┌─────────────────────────────────────────┐
│           Application State              │
├─────────────────────────────────────────┤
│                                          │
│  ┌────────────┐        ┌─────────────┐  │
│  │  UI State  │        │ Server State│  │
│  │  (Zustand) │        │(React Query)│  │
│  └────────────┘        └─────────────┘  │
│                                          │
│  • Theme Mode          • Notes          │
│  • Sidebar State       • Tags           │
│  • Editor Mode         • Folders        │
│  • Font Settings       • Search Results │
│                                          │
└─────────────────────────────────────────┘
```

## 📁 Chi tiết cấu trúc

### App Directory (Next.js App Router)

```
app/
├── (auth)/                    # Route group cho authentication
│   ├── login/page.tsx        # Không có layout riêng
│   └── register/page.tsx     # Hiển thị fullscreen
│
├── (dashboard)/              # Route group với AppShell layout
│   ├── layout.tsx           # Wrap tất cả routes trong AppShell
│   ├── dashboard/page.tsx   # Dashboard chính
│   ├── notes/
│   │   ├── page.tsx         # Danh sách notes
│   │   ├── [id]/page.tsx    # Xem/sửa note theo ID
│   │   └── new/page.tsx     # Tạo note mới
│   ├── graph/page.tsx       # Knowledge graph (coming soon)
│   └── settings/page.tsx    # Settings
│
├── layout.tsx               # Root layout với providers
└── page.tsx                 # Home - redirect to dashboard
```

### Components Directory

```
components/
├── editor/                   # Editor-related components
│   ├── MarkdownEditor.tsx   
│   │   └── Monaco Editor wrapper
│   │       • Dynamic import (no SSR)
│   │       • Theme sync
│   │       • Line numbers, word wrap
│   │
│   ├── MarkdownPreview.tsx  
│   │   └── Markdown renderer
│   │       • remark-gfm (GitHub Flavored)
│   │       • rehype-sanitize (security)
│   │       • Custom styling
│   │
│   └── NoteEditor.tsx       
│       └── Complete editor
│           • Toolbar with formatting
│           • Split/Edit/Preview modes
│           • Auto-save
│           • Word count
│
├── layout/                   # Layout components
│   ├── AppShell.tsx         
│   │   └── Main layout structure
│   │       • AppBar + Sidebar + Content
│   │       • Responsive behavior
│   │       • Search dialog integration
│   │
│   ├── TopAppBar.tsx        
│   │   └── Top navigation
│   │       • Search trigger (Cmd+K)
│   │       • New note button
│   │       • Theme toggle
│   │       • User profile
│   │
│   └── Sidebar.tsx          
│       └── Side navigation
│           • Navigation menu
│           • Pinned notes
│           • Tags
│           • Settings link
│
├── providers/                # React Context providers
│   ├── ThemeProvider.tsx    # MUI theme + dark mode
│   ├── ReactQueryProvider.tsx # React Query client
│   └── index.tsx            # Combined providers
│
└── ui/                       # Reusable UI components
    └── SearchDialog.tsx     
        └── Global search
            • Keyboard shortcuts
            • Debounced search
            • Note previews
```

### Lib Directory

```
lib/
├── hooks/                    # Custom React hooks
│   ├── useNotes.ts          
│   │   └── React Query hooks
│   │       • useNotes() - Fetch all notes
│   │       • useNote(id) - Fetch single note
│   │       • useCreateNote() - Create mutation
│   │       • useUpdateNote() - Update mutation
│   │       • useDeleteNote() - Delete mutation
│   │       • useSearchNotes() - Search query
│   │
│   └── useDebounce.ts       
│       └── Debounce utility hook
│
├── services/                 # API service layer
│   ├── notesApi.ts          
│   │   └── API functions
│   │       • getNotes()
│   │       • getNote(id)
│   │       • createNote()
│   │       • updateNote()
│   │       • deleteNote()
│   │       • searchNotes()
│   │       ⚠️ Currently uses mock data
│   │       ✅ Ready for real API integration
│   │
│   └── mockData.ts          
│       └── Development data
│           • mockNotes[]
│           • mockTags[]
│           • mockFolders[]
│
├── stores/                   # Zustand stores
│   ├── useUIStore.ts        
│   │   └── UI state management
│   │       • themeMode (light/dark/system)
│   │       • sidebarOpen
│   │       • sidebarWidth
│   │       • fontSize
│   │       • fontFamily
│   │       • Persisted to localStorage
│   │
│   └── useEditorStore.ts    
│       └── Editor state
│           • content
│           • mode (edit/split/preview)
│           • isDirty
│           • lastSaved
│           • wordCount
│           • cursorPosition
│
├── types/                    # TypeScript definitions
│   └── index.ts             
│       └── Core types
│           • Note, Folder, Tag
│           • User
│           • EditorState, EditorMode
│           • SearchFilters, SearchResult
│           • GraphNode, GraphEdge
│           • ApiResponse, PaginatedResponse
│
└── utils/                    # Utility functions
    └── (to be added)
```

### Styles Directory

```
styles/
└── theme.ts                  # MUI theme configuration
    ├── lightTheme           # Light mode palette
    ├── darkTheme            # Dark mode palette
    ├── baseThemeOptions     # Shared configuration
    │   ├── typography       # Font scale
    │   ├── shape           # Border radius (12px)
    │   └── components      # Component overrides
    └── getTheme(mode)      # Helper function
```

## 🔄 Data Flow

### Read Operation (Query)
```
Component
    ↓ (calls)
useNotes() hook
    ↓ (uses)
React Query
    ↓ (fetches from)
notesApi.getNotes()
    ↓ (currently)
mockData.ts
    ↓ (future)
Real API Endpoint
```

### Write Operation (Mutation)
```
Component (e.g., NoteEditor)
    ↓ (calls onSave)
useUpdateNote() hook
    ↓ (mutate)
React Query Mutation
    ↓ (calls)
notesApi.updateNote(id, data)
    ↓ (on success)
Invalidate cache
    ↓
UI auto-updates
```

### UI State Flow
```
Component
    ↓ (reads)
useUIStore()
    ↓ (state stored in)
Zustand Store
    ↓ (persisted to)
LocalStorage
    ↓ (on mount)
Rehydrate state
```

## 🎨 Theme System

### Theme Provider Hierarchy
```
<html>
  <body>
    <AppProviders>
      <ReactQueryProvider>
        <ThemeProvider>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ReactQueryProvider>
    </AppProviders>
  </body>
</html>
```

### Theme Mode Logic
```javascript
themeMode = 'system'
    ↓
Check window.matchMedia('prefers-color-scheme: dark')
    ↓
actualMode = 'dark' or 'light'
    ↓
getTheme(actualMode)
    ↓
darkTheme or lightTheme
```

## 🚀 Performance Optimizations

### 1. Code Splitting
```typescript
// Monaco Editor - dynamic import
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,  // No server-side rendering
  loading: () => <Skeleton />
});
```

### 2. React Query Caching
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,  // 1 minute
      refetchOnWindowFocus: false,
    },
  },
});
```

### 3. State Optimization
```typescript
// Zustand - granular subscriptions
const themeMode = useUIStore((state) => state.themeMode);
// Only re-renders when themeMode changes
```

### 4. Memoization
```typescript
// Theme computation
const theme = useMemo(() => getTheme(actualMode), [actualMode]);
```

## 🔐 Security Considerations

### 1. Markdown Sanitization
```typescript
// MarkdownPreview.tsx
<ReactMarkdown
  rehypePlugins={[rehypeRaw, rehypeSanitize]}  // ⚠️ Critical
>
  {content}
</ReactMarkdown>
```

### 2. Type Safety
- No `dangerouslySetInnerHTML`
- All user input is typed
- API responses are validated

### 3. Future Enhancements
- [ ] XSS protection
- [ ] CSRF tokens
- [ ] Rate limiting
- [ ] Input validation schema (Zod)

## 🧪 Testing Strategy (Future)

### Unit Tests
```
lib/
├── hooks/
│   └── __tests__/
│       ├── useNotes.test.ts
│       └── useDebounce.test.ts
├── services/
│   └── __tests__/
│       └── notesApi.test.ts
└── stores/
    └── __tests__/
        ├── useUIStore.test.ts
        └── useEditorStore.test.ts
```

### Component Tests
```
components/
├── editor/
│   └── __tests__/
│       ├── MarkdownEditor.test.tsx
│       ├── MarkdownPreview.test.tsx
│       └── NoteEditor.test.tsx
└── layout/
    └── __tests__/
        ├── AppShell.test.tsx
        ├── TopAppBar.test.tsx
        └── Sidebar.test.tsx
```

### E2E Tests
```
e2e/
├── notes.spec.ts          # CRUD operations
├── search.spec.ts         # Search functionality
├── editor.spec.ts         # Editor interactions
└── theme.spec.ts          # Theme switching
```

## 🔄 Migration Paths

### From Mock to Real API

1. **Update service layer**
```typescript
// lib/services/notesApi.ts
export const notesApi = {
  async getNotes() {
    const response = await fetch(`${API_URL}/notes`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },
  // ... other methods
};
```

2. **Add authentication**
```typescript
const response = await fetch(`${API_URL}/notes`, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

3. **No changes needed in components!** 🎉

### Adding New Features

#### Example: Add Comments Feature

1. **Define types**
```typescript
// lib/types/index.ts
export interface Comment {
  id: string;
  noteId: string;
  userId: string;
  content: string;
  createdAt: Date;
}
```

2. **Create service**
```typescript
// lib/services/commentsApi.ts
export const commentsApi = {
  async getComments(noteId: string) { ... },
  async createComment(data) { ... },
};
```

3. **Create hook**
```typescript
// lib/hooks/useComments.ts
export const useComments = (noteId: string) => {
  return useQuery({
    queryKey: ['comments', noteId],
    queryFn: () => commentsApi.getComments(noteId),
  });
};
```

4. **Create component**
```typescript
// components/comments/CommentList.tsx
export function CommentList({ noteId }: Props) {
  const { data: comments } = useComments(noteId);
  // ... render comments
}
```

5. **Use in page**
```typescript
// app/(dashboard)/notes/[id]/page.tsx
<NoteEditor ... />
<CommentList noteId={noteId} />
```

## 🎯 Best Practices

### 1. Component Guidelines
- ✅ One component per file
- ✅ Props interface above component
- ✅ Use functional components + hooks
- ✅ Extract complex logic to custom hooks
- ❌ No business logic in components

### 2. State Management
- ✅ UI state → Zustand
- ✅ Server state → React Query
- ✅ Form state → React Hook Form (future)
- ❌ Don't mix state types

### 3. Naming Conventions
- Components: `PascalCase.tsx`
- Hooks: `use*.ts`
- Utils: `camelCase.ts`
- Types: `PascalCase` interface/type
- Constants: `UPPER_SNAKE_CASE`

### 4. File Organization
```
feature/
├── index.ts              # Public API
├── Component.tsx         # Main component
├── Component.styles.ts   # Styles (if needed)
├── types.ts              # Local types
└── utils.ts              # Helper functions
```

## 📚 Further Reading

- [Next.js App Router](https://nextjs.org/docs/app)
- [Material UI v6](https://mui.com/material-ui/getting-started/)
- [Zustand](https://github.com/pmndrs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

---

**Last Updated**: December 2025
