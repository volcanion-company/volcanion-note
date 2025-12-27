# 🌋 Volcanion Notes

A modern, feature-rich note-taking and knowledge management application built with Next.js 14+, TypeScript, and Material UI.

![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)
![Material UI](https://img.shields.io/badge/Material%20UI-v6-007FFF)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 📝 Note Management
- **Rich Markdown Editor** - Full-featured editor powered by Monaco Editor
- **Live Preview** - Split view with real-time markdown rendering
- **Auto-save** - Never lose your work with automatic saving
- **Tags & Folders** - Organize notes efficiently
- **Pinned Notes** - Quick access to important notes
- **Full-text Search** - Fast search with keyboard shortcuts (Cmd/Ctrl+K)

### 🎨 Modern UI/UX
- **Material Design** - Clean, professional interface using MUI v6
- **Dark Mode** - First-class dark mode support with system preference detection
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Smooth Animations** - Polished transitions and interactions
- **Keyboard Shortcuts** - Power-user friendly

### 🚀 Technical Highlights
- **Next.js App Router** - Latest Next.js features with server components
- **TypeScript** - 100% type-safe codebase
- **State Management** - Zustand for local state, React Query for server state
- **Performance** - Optimized with code splitting and dynamic imports
- **Extensible** - Clean architecture ready for AI, collaboration features

## 📁 Project Structure

```
volcanion-note/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/              # Main app routes
│   │   ├── dashboard/            # Dashboard page
│   │   ├── notes/                # Notes management
│   │   │   ├── [id]/            # Single note view/edit
│   │   │   ├── new/             # Create new note
│   │   │   └── page.tsx         # Notes list
│   │   ├── graph/                # Knowledge graph
│   │   ├── settings/             # Settings page
│   │   └── layout.tsx           # Dashboard layout with AppShell
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Home page (redirects to dashboard)
│
├── components/
│   ├── editor/                   # Editor components
│   │   ├── MarkdownEditor.tsx   # Monaco Editor wrapper
│   │   ├── MarkdownPreview.tsx  # Markdown renderer
│   │   └── NoteEditor.tsx       # Complete editor with toolbar
│   ├── layout/                   # Layout components
│   │   ├── AppShell.tsx         # Main app shell
│   │   ├── TopAppBar.tsx        # Top navigation bar
│   │   └── Sidebar.tsx          # Side navigation
│   ├── providers/                # React Context providers
│   │   ├── ThemeProvider.tsx    # MUI theme provider
│   │   ├── ReactQueryProvider.tsx
│   │   └── index.tsx            # Combined providers
│   └── ui/                       # Reusable UI components
│       └── SearchDialog.tsx      # Global search dialog
│
├── lib/
│   ├── hooks/                    # Custom React hooks
│   │   ├── useNotes.ts          # React Query hooks for notes
│   │   └── useDebounce.ts       # Debounce hook
│   ├── services/                 # API service layer
│   │   ├── notesApi.ts          # Notes API functions
│   │   └── mockData.ts          # Mock data for development
│   ├── stores/                   # Zustand stores
│   │   ├── useUIStore.ts        # UI state (theme, sidebar, etc.)
│   │   └── useEditorStore.ts    # Editor state
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts
│   └── utils/                    # Utility functions
│
├── styles/
│   └── theme.ts                  # MUI theme configuration
│
└── public/                       # Static assets

```

## 🛠️ Tech Stack

### Core
- **[Next.js 14+](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[React 18+](https://react.dev/)** - UI library

### UI & Styling
- **[Material UI v6](https://mui.com/)** - Component library
- **[MUI X](https://mui.com/x/)** - Advanced components (DataGrid, DatePicker)
- **[Emotion](https://emotion.sh/)** - CSS-in-JS

### State Management
- **[Zustand](https://github.com/pmndrs/zustand)** - Lightweight state management
- **[TanStack Query (React Query)](https://tanstack.com/query)** - Server state management

### Editor & Markdown
- **[Monaco Editor](https://microsoft.github.io/monaco-editor/)** - VS Code editor
- **[React Markdown](https://github.com/remarkjs/react-markdown)** - Markdown rendering
- **[remark-gfm](https://github.com/remarkjs/remark-gfm)** - GitHub Flavored Markdown
- **[rehype](https://github.com/rehypejs/rehype)** - HTML processing

### Utilities
- **[date-fns](https://date-fns.org/)** - Date manipulation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/volcanion-note.git
cd volcanion-note
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Usage

### Creating a Note
1. Click the "+" button in the top app bar
2. Start typing in the editor
3. Notes are auto-saved every 2 seconds

### Searching Notes
- Press `Cmd+K` (Mac) or `Ctrl+K` (Windows/Linux)
- Type your search query
- Click on a result to open the note

### Changing Theme
- Click the theme toggle icon in the top app bar
- Choose between Light, Dark, or System preference

### Editor Modes
- **Edit Mode** - Full-screen editor
- **Split Mode** - Editor + Preview side-by-side
- **Preview Mode** - Read-only preview

## 🎨 Customization

### Theme Configuration
Edit `styles/theme.ts` to customize colors, typography, and spacing:

```typescript
export const lightTheme = createTheme({
  palette: {
    primary: {
      main: '#3f51b5', // Change primary color
    },
    // ... more customization
  },
});
```

### Adding New Features

#### 1. Create a new component
```tsx
// components/ui/MyComponent.tsx
export function MyComponent() {
  return <div>My Component</div>;
}
```

#### 2. Add state management (if needed)
```typescript
// lib/stores/useMyStore.ts
import { create } from 'zustand';

export const useMyStore = create((set) => ({
  data: null,
  setData: (data) => set({ data }),
}));
```

#### 3. Create API service
```typescript
// lib/services/myApi.ts
export const myApi = {
  async getData() {
    // API call
  },
};
```

#### 4. Add React Query hook
```typescript
// lib/hooks/useMyData.ts
import { useQuery } from '@tanstack/react-query';
import { myApi } from '@/lib/services/myApi';

export const useMyData = () => {
  return useQuery({
    queryKey: ['myData'],
    queryFn: myApi.getData,
  });
};
```

## 🏗️ Architecture

### Design Principles
1. **Separation of Concerns** - Clear separation between UI, business logic, and data
2. **Type Safety** - 100% TypeScript with strict mode
3. **Performance** - Code splitting, lazy loading, and memoization
4. **Maintainability** - Clean code, consistent patterns, comprehensive comments
5. **Scalability** - Ready for features like AI, real-time collaboration, plugins

### State Management Strategy
- **UI State** - Zustand (theme, sidebar, editor mode)
- **Server State** - React Query (notes, tags, folders)
- **Form State** - React Hook Form (future)
- **URL State** - Next.js routing

### API Integration
Currently using mock data. To integrate with a real backend:

1. Update `lib/services/notesApi.ts`:
```typescript
export const notesApi = {
  async getNotes() {
    const response = await fetch('/api/notes');
    return response.json();
  },
  // ... other methods
};
```

2. Add API routes in `app/api/`:
```typescript
// app/api/notes/route.ts
export async function GET() {
  const notes = await db.notes.findMany();
  return Response.json(notes);
}
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run type-check   # TypeScript type checking

# Testing (to be added)
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Docker
```bash
docker build -t volcanion-note .
docker run -p 3000:3000 volcanion-note
```

### Other Platforms
This is a standard Next.js app and can be deployed to:
- AWS Amplify
- Netlify
- Railway
- Render
- etc.

## 🎯 Roadmap

### Phase 1 (Current)
- [x] Basic note CRUD
- [x] Markdown editor
- [x] Search functionality
- [x] Theme support
- [x] Responsive design

### Phase 2 (Next)
- [ ] Real backend integration
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] File attachments
- [ ] Export/Import (PDF, Markdown, JSON)

### Phase 3 (Future)
- [ ] AI-powered features
  - [ ] Auto-tagging
  - [ ] Content suggestions
  - [ ] Smart search
- [ ] Knowledge graph visualization
- [ ] Plugin system
- [ ] Mobile apps (React Native)
- [ ] E2E encryption

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style
- Use TypeScript for all new code
- Follow the existing folder structure
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Material UI](https://mui.com/) - React Component Library
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - VS Code Editor
- [React Query](https://tanstack.com/query) - Powerful async state management
- [Zustand](https://github.com/pmndrs/zustand) - Simple state management

## 📞 Support

- 📧 Email: support@volcanion-notes.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/volcanion-note/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/volcanion-note/discussions)

---

Made with ❤️ by [Your Name](https://github.com/yourusername)
