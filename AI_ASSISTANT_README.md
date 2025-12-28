# 🤖 AI Assistant - Non-Intrusive Editor Integration

## Philosophy: AI Assists, Doesn't Replace

The AI Assistant in Volcanion Note follows a **user-first, non-intrusive** design philosophy:

> **AI helps you write better, not write for you.**

### Core Principles

1. **User-Invoked Only** - AI never activates automatically
2. **Inline, No Modals** - No popups blocking your flow
3. **Preview Before Commit** - You control what gets inserted
4. **Keyboard-First** - Every action has a shortcut
5. **Non-Blocking** - Editor remains responsive during AI calls

---

## Features

### 1. Selection-Based AI Actions

**How it works:**
1. Select any text in the editor
2. A small floating toolbar appears near your selection
3. Click an action: Rewrite, Summarize, Explain, etc.
4. Preview the result in a panel
5. Accept (replace) or Insert below

**Actions Available:**
- **Rewrite** - Make text clearer and more concise
- **Summarize** - Generate a summary
- **Explain** - Explain concepts in simple terms
- **Shorter** - Condense text
- **Longer** - Expand with more details
- **Translate** - Translate to another language

**Keyboard Shortcuts:**
- `Ctrl/Cmd + Enter` - Accept and replace
- `Esc` - Cancel

---

### 2. Inline Completion (Ghost Text)

**How it works:**
1. Type normally in the editor
2. Press `Ctrl + Space` to request AI completion
3. Ghost text appears inline (gray, italic)
4. Press `Tab` to accept, `Esc` to dismiss

**Use Cases:**
- Continue a sentence
- Complete a thought
- Generate next paragraph

**Note:** Currently shows as a popup indicator. Full inline ghost text requires Monaco decoration API integration.

---

### 3. AI Preview Panel

**What it does:**
- Shows AI output before inserting
- Provides clear actions: Replace, Insert, Copy, Regenerate
- Shows metadata: model, latency, tokens used

**Actions:**
- **Replace** - Replace selected text with AI output
- **Insert** - Insert AI output below selection
- **Copy** - Copy to clipboard
- **Regenerate** - Run AI action again

---

## Architecture

### File Structure

```
components/
└── ai/
    ├── AISelectionToolbar.tsx    # Floating toolbar on text selection
    ├── AIPreviewPanel.tsx         # Preview AI output with actions
    ├── AIInlineCompletion.tsx     # Ghost text completion
    └── (future) AISlashCommand.tsx

lib/
├── stores/
│   └── ai.store.ts                # Zustand state for AI interactions
├── hooks/
│   └── useAIAction.ts             # Hook for invoking AI actions
└── types/
    └── ai.ts                      # TypeScript definitions
```

---

## Integration Points

### MarkdownEditor Integration

The AI components are integrated as **non-blocking overlays** in MarkdownEditor:

```tsx
<MarkdownEditor>
  {/* Main editor */}
  <Monaco ... />
  
  {/* AI Overlays - Non-intrusive */}
  <AISelectionToolbar />
  <AIPreviewPanel />
  <AIInlineCompletion />
</MarkdownEditor>
```

### State Management

AI state is **separate** from editor state:
- `useEditorStore()` - Editor content, mode, selection
- `useAIStore()` - AI actions, loading, preview

This separation ensures:
- AI doesn't interfere with editor state
- Editor remains responsive during AI calls
- Easy to disable AI completely

---

## Backend Integration (Future)

Currently uses **mock AI service** for demonstration. To integrate with real AI:

### Option 1: OpenAI API
```typescript
// lib/services/ai.service.ts
async function callOpenAI(request: AIActionRequest) {
  const response = await fetch('/api/ai', {
    method: 'POST',
    body: JSON.stringify({
      prompt: buildPrompt(request),
      model: 'gpt-4',
    }),
  });
  return response.json();
}
```

### Option 2: Local AI (Ollama, llama.cpp)
```typescript
async function callLocalAI(request: AIActionRequest) {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model: 'llama2',
      prompt: buildPrompt(request),
    }),
  });
  return response.json();
}
```

### Option 3: Custom AI Backend
Replace `mockAIService()` in `ai.store.ts` with your API client.

---

## Usage Examples

### Basic Usage

```typescript
import { useAIAction } from '@/lib/hooks/useAIAction';

function MyComponent() {
  const { execute, loading } = useAIAction();
  
  const handleRewrite = async () => {
    await execute({
      action: 'rewrite',
      input: selectedText,
      context: {
        noteTitle: 'My Note',
        noteTags: ['important'],
      },
    });
  };
}
```

### Programmatic AI Invocation

```typescript
import { useAIStore } from '@/lib/stores/ai.store';

function MyComponent() {
  const { executeAction } = useAIStore();
  
  const runAI = async () => {
    await executeAction({
      action: 'summarize',
      input: noteContent,
    });
  };
}
```

---

## UX Guidelines

### DO ✅
- Show AI as an **option**, not a requirement
- Always **preview** before inserting
- Provide **clear visual feedback** (loading, success, error)
- Use **subtle UI** (small buttons, inline panels)
- Support **keyboard shortcuts**

### DON'T ❌
- Auto-trigger AI without user action
- Use fullscreen modals
- Block the editor during AI calls
- Auto-insert AI output without confirmation
- Send entire document as context (privacy + cost)

---

## Performance Considerations

### Context Limits
- Max context: 2000 characters by default
- Configurable in `ai.store.ts`
- Prevents expensive API calls

### Debouncing
- Inline completion debounced by 500ms
- Prevents excessive API calls while typing

### Cancellation
- All AI actions can be cancelled
- Prevents wasted resources

### Caching (Future)
- Cache AI results for identical requests
- Reduces API calls and cost

---

## Future Enhancements

### Phase 2: Advanced Actions
- [ ] Generate outline from note
- [ ] Continue writing (context-aware)
- [ ] Fix grammar/spelling
- [ ] Change tone (formal/casual/professional)
- [ ] Expand bullet points to paragraphs

### Phase 3: Slash Commands
- [ ] `/ai rewrite` - Quick AI invocation
- [ ] `/ai summarize`
- [ ] `/ai outline`
- [ ] Inline command palette with fuzzy search

### Phase 4: Knowledge Graph Integration
- [ ] AI suggests related notes
- [ ] AI generates backlinks
- [ ] AI finds connections in knowledge base
- [ ] AI-powered daily summary

### Phase 5: Personalization
- [ ] Learn writing style
- [ ] Custom prompts
- [ ] Multi-model support (GPT-4, Claude, Local)
- [ ] Offline mode with local AI

---

## Configuration

### Enable/Disable AI

```typescript
// lib/stores/ai.store.ts
const AI_CONFIG = {
  enabled: true,              // Master switch
  autoComplete: false,        // Inline completion on/off
  maxContextLength: 2000,     // Max chars to send
  debounceMs: 500,           // Completion debounce
};
```

### Customize Actions

```typescript
// components/ai/AISelectionToolbar.tsx
const ACTIONS = [
  { id: 'rewrite', label: 'Rewrite', icon: <AutoFixHighIcon /> },
  { id: 'summarize', label: 'Summarize', icon: <SummarizeIcon /> },
  // Add your custom actions
];
```

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Request inline completion | `Ctrl/Cmd + Space` |
| Accept completion | `Tab` |
| Dismiss completion | `Esc` |
| Accept AI preview (replace) | `Ctrl/Cmd + Enter` |
| Cancel AI preview | `Esc` |

---

## Privacy & Security

### Data Handling
- Only **selected text** is sent to AI
- No automatic data collection
- Context is **limited and explicit**

### Best Practices
- Don't send sensitive data to cloud AI
- Use local AI for private notes
- Implement request sanitization
- Add user consent for AI features

---

## Troubleshooting

### AI toolbar not appearing
- Make sure text is selected (not just cursor placement)
- Check browser console for errors

### Preview panel stuck
- Press `Esc` to force close
- Refresh page if issue persists

### Slow AI responses
- Check network tab for API latency
- Consider using local AI for faster responses
- Reduce context length in config

---

## Contributing

When adding new AI features:

1. **Follow UX principles** - Non-intrusive, user-invoked only
2. **Add keyboard shortcuts** - Accessibility first
3. **Show loading states** - Clear feedback
4. **Handle errors gracefully** - Don't break editor
5. **Document thoroughly** - Update this README

---

## Credits

Inspired by:
- **Cursor** - Inline AI completion
- **Notion AI** - Selection-based actions
- **GitHub Copilot** - Ghost text suggestions
- **Obsidian Canvas** - Non-intrusive AI assistance

Built with:
- **Next.js** - React framework
- **Monaco Editor** - VSCode editor
- **Material UI** - Component library
- **Zustand** - State management
