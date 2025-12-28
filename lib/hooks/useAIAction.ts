/**
 * useAIAction - Hook for AI Actions
 * 
 * Simplifies AI action invocation from components.
 * Handles loading, error, and result states.
 * 
 * Usage:
 * const { execute, loading, error } = useAIAction();
 * execute({ action: 'rewrite', input: selectedText });
 */

import { useState, useCallback } from 'react';
import { useAIStore } from '@/lib/stores/ai.store';
import { AIActionRequest, AIActionResult } from '@/lib/types/ai';

export function useAIAction() {
  const { executeAction, loading, error, cancelAction } = useAIStore();
  const [lastResult, setLastResult] = useState<AIActionResult | null>(null);

  const execute = useCallback(
    async (request: AIActionRequest) => {
      try {
        await executeAction(request);
        // Result will be available in preview panel
      } catch (err) {
        console.error('AI action failed:', err);
      }
    },
    [executeAction]
  );

  const cancel = useCallback(() => {
    cancelAction();
  }, [cancelAction]);

  return {
    execute,
    cancel,
    loading: loading.isLoading,
    error,
    lastResult,
  };
}
