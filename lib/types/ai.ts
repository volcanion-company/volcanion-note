/**
 * AI Assistant Type Definitions
 * 
 * Non-intrusive AI assistance for markdown editing.
 * Principles:
 * - User-invoked only
 * - Inline, no modals
 * - One action at a time
 * - Preview before commit
 */

/**
 * AI Action Types
 */
export type AIActionType =
  | 'complete'      // Inline completion (ghost text)
  | 'rewrite'       // Rewrite selection
  | 'summarize'     // Summarize content
  | 'explain'       // Explain concept/code
  | 'outline'       // Generate outline
  | 'continue'      // Continue writing
  | 'translate'     // Translate text
  | 'shorter'       // Make text shorter
  | 'longer'        // Make text longer
  | 'formal'        // Make text more formal
  | 'casual';       // Make text more casual

/**
 * AI Action Request
 */
export interface AIActionRequest {
  action: AIActionType;
  input: string;              // Selected text or context
  context?: {
    noteTitle?: string;
    noteTags?: string[];
    surroundingText?: string; // For better context
  };
}

/**
 * AI Action Result
 */
export interface AIActionResult {
  action: AIActionType;
  input: string;
  output: string;
  metadata?: {
    model?: string;
    tokensUsed?: number;
    latency?: number;
  };
}

/**
 * AI Completion State (Ghost Text)
 */
export interface AICompletion {
  text: string;              // Ghost text to show
  position: {
    line: number;
    column: number;
  };
  accepted: boolean;
}

/**
 * AI Selection Action (Toolbar)
 */
export interface AISelectionAction {
  id: AIActionType;
  label: string;
  icon: string;              // MUI icon name or emoji
  description: string;
  shortcut?: string;
}

/**
 * AI Slash Command
 */
export interface AISlashCommand {
  id: string;
  trigger: string;           // e.g., "/ai rewrite"
  action: AIActionType;
  label: string;
  description: string;
  icon: string;
}

/**
 * AI Preview State
 */
export interface AIPreview {
  isOpen: boolean;
  result: AIActionResult | null;
  position: {
    top: number;
    left: number;
  } | null;
}

/**
 * AI Loading State
 */
export interface AILoadingState {
  isLoading: boolean;
  action: AIActionType | null;
  canCancel: boolean;
}

/**
 * AI Store State
 */
export interface AIState {
  // Completion (ghost text)
  completion: AICompletion | null;
  
  // Selection toolbar
  isSelectionToolbarOpen: boolean;
  selectionToolbarPosition: { top: number; left: number } | null;
  selectedText: string;
  
  // Preview panel
  preview: AIPreview;
  
  // Loading state
  loading: AILoadingState;
  
  // Error state
  error: string | null;
  
  // Last used action (for repeat)
  lastAction: AIActionType | null;
  
  // Actions
  setCompletion: (completion: AICompletion | null) => void;
  acceptCompletion: () => void;
  dismissCompletion: () => void;
  
  openSelectionToolbar: (text: string, position: { top: number; left: number }) => void;
  closeSelectionToolbar: () => void;
  
  executeAction: (request: AIActionRequest) => Promise<void>;
  showPreview: (result: AIActionResult, position: { top: number; left: number }) => void;
  closePreview: () => void;
  acceptPreview: () => void;
  
  setLoading: (loading: boolean, action?: AIActionType) => void;
  setError: (error: string | null) => void;
  
  cancelAction: () => void;
  reset: () => void;
}

/**
 * AI Configuration
 */
export interface AIConfig {
  enabled: boolean;
  autoComplete: boolean;      // Enable ghost text completion
  maxContextLength: number;   // Max chars to send as context
  debounceMs: number;         // Debounce for inline completion
}
