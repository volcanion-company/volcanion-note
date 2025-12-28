/**
 * AI Assistant Store - Zustand State Management
 * 
 * Manages AI interaction state for non-intrusive editor assistance.
 * 
 * Design principles:
 * - User-invoked only
 * - Lightweight state
 * - No automatic triggers
 * - Clear loading/error states
 */

import { create } from 'zustand';
import {
  AIState,
  AIActionRequest,
  AIActionResult,
  AICompletion,
  AIActionType,
} from '@/lib/types/ai';

/**
 * AI Mock Service (Frontend only - replace with real API later)
 * 
 * This simulates AI responses. In production, this would call
 * your AI backend API (OpenAI, Anthropic, local model, etc.)
 */
async function mockAIService(request: AIActionRequest): Promise<AIActionResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));
  
  // Mock responses based on action type
  const mockOutputs: Record<AIActionType, string> = {
    complete: request.input + ' and implementing best practices for maintainability.',
    rewrite: `Here's a clearer version:\n\n${request.input.split(' ').reverse().join(' ')}`,
    summarize: `Summary: ${request.input.substring(0, 50)}...`,
    explain: `Explanation: This concept refers to ${request.input} which is commonly used in...`,
    outline: `# Outline\n\n## Main Points\n- Point 1\n- Point 2\n- Point 3`,
    continue: `${request.input} Furthermore, we should consider the implications of...`,
    translate: `[Translated]: ${request.input}`,
    shorter: request.input.split(' ').slice(0, Math.ceil(request.input.split(' ').length / 2)).join(' '),
    longer: `${request.input} Additionally, it's important to note that this approach provides several benefits including improved maintainability and scalability.`,
    formal: `It is hereby noted that ${request.input.toLowerCase()}`,
    casual: `So basically, ${request.input.toLowerCase()}`,
  };
  
  return {
    action: request.action,
    input: request.input,
    output: mockOutputs[request.action] || 'AI output here',
    metadata: {
      model: 'mock-model',
      tokensUsed: 100,
      latency: 1200,
    },
  };
}

/**
 * Initial AI state
 */
const initialState = {
  completion: null as AICompletion | null,
  isSelectionToolbarOpen: false,
  selectionToolbarPosition: null as { top: number; left: number } | null,
  selectedText: '',
  preview: {
    isOpen: false,
    result: null,
    position: null,
  },
  loading: {
    isLoading: false,
    action: null,
    canCancel: true,
  },
  error: null as string | null,
  lastAction: null as AIActionType | null,
};

/**
 * AI Store Hook
 */
export const useAIStore = create<AIState>((set, get) => ({
  ...initialState,

  /**
   * Inline Completion (Ghost Text)
   */
  setCompletion: (completion) => {
    set({ completion });
  },

  acceptCompletion: () => {
    const { completion } = get();
    if (!completion) return;
    
    // Mark as accepted - parent component will insert text
    set({
      completion: { ...completion, accepted: true },
    });
    
    // Clear after short delay to allow insertion
    setTimeout(() => {
      set({ completion: null });
    }, 100);
  },

  dismissCompletion: () => {
    set({ completion: null });
  },

  /**
   * Selection Toolbar
   */
  openSelectionToolbar: (text, position) => {
    set({
      isSelectionToolbarOpen: true,
      selectionToolbarPosition: position,
      selectedText: text,
    });
  },

  closeSelectionToolbar: () => {
    set({
      isSelectionToolbarOpen: false,
      selectionToolbarPosition: null,
      selectedText: '',
    });
  },

  /**
   * Execute AI Action
   */
  executeAction: async (request) => {
    try {
      set({
        loading: { isLoading: true, action: request.action, canCancel: true },
        error: null,
        lastAction: request.action,
      });

      // Close selection toolbar if open
      get().closeSelectionToolbar();

      // Call AI service (mock for now)
      const result = await mockAIService(request);

      // Show preview with result
      const position = get().selectionToolbarPosition || { top: 100, left: 100 };
      get().showPreview(result, position);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'AI request failed';
      set({
        error: errorMessage,
        loading: { isLoading: false, action: null, canCancel: false },
      });
    }
  },

  /**
   * Preview Panel
   */
  showPreview: (result, position) => {
    set({
      preview: {
        isOpen: true,
        result,
        position,
      },
      loading: { isLoading: false, action: null, canCancel: false },
    });
  },

  closePreview: () => {
    set({
      preview: {
        isOpen: false,
        result: null,
        position: null,
      },
    });
  },

  acceptPreview: () => {
    // Mark preview as accepted - parent will handle insertion
    const { preview } = get();
    if (!preview.result) return;
    
    // Close preview - parent component will insert text
    get().closePreview();
  },

  /**
   * Loading State
   */
  setLoading: (isLoading, action) => {
    set({
      loading: {
        isLoading,
        action: action || null,
        canCancel: isLoading,
      },
    });
  },

  /**
   * Error State
   */
  setError: (error) => {
    set({ error });
  },

  /**
   * Cancel Action
   */
  cancelAction: () => {
    set({
      loading: { isLoading: false, action: null, canCancel: false },
      error: null,
    });
  },

  /**
   * Reset State
   */
  reset: () => set(initialState),
}));
