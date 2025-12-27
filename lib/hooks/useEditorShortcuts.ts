/**
 * useEditorShortcuts - Keyboard Shortcuts Hook
 * 
 * Manages global keyboard shortcuts for the editor.
 * Features:
 * - Cmd/Ctrl+P: Quick note opener
 * - Cmd/Ctrl+K: Command palette
 * - Cmd/Ctrl+\: Toggle split view
 * - Cmd/Ctrl+E: Toggle preview
 * - Cmd/Ctrl+B/I/L: Text formatting
 * - Cmd/Ctrl+Shift+F: Focus mode
 * 
 * Cross-platform: Automatically handles Cmd (Mac) vs Ctrl (Windows/Linux)
 */

import { useEffect, useCallback } from 'react';
import { useEditorStore } from '@/lib/stores/editor.store';

interface EditorShortcutsOptions {
  onOpenNote?: () => void;
  onCommandPalette?: () => void;
  onFormat?: (format: 'bold' | 'italic' | 'code' | 'link') => void;
  onSave?: () => void;
  disabled?: boolean;
}

export function useEditorShortcuts(options: EditorShortcutsOptions = {}) {
  const {
    onOpenNote,
    onCommandPalette,
    onFormat,
    onSave,
    disabled = false,
  } = options;

  const { setMode, toggleFocusMode } = useEditorStore();

  /**
   * Check if Cmd (Mac) or Ctrl (Windows/Linux) is pressed
   */
  const isModKey = useCallback((event: KeyboardEvent) => {
    return event.metaKey || event.ctrlKey;
  }, []);

  /**
   * Handle keyboard shortcuts
   */
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (disabled) return;

      const isMod = isModKey(event);

      // Cmd/Ctrl+P: Open note
      if (isMod && event.key === 'p') {
        event.preventDefault();
        onOpenNote?.();
        return;
      }

      // Cmd/Ctrl+K: Command palette
      if (isMod && event.key === 'k') {
        event.preventDefault();
        onCommandPalette?.();
        return;
      }

      // Cmd/Ctrl+\: Toggle split view
      if (isMod && event.key === '\\') {
        event.preventDefault();
        setMode('split');
        return;
      }

      // Cmd/Ctrl+E: Toggle preview
      if (isMod && event.key === 'e') {
        event.preventDefault();
        setMode('preview');
        return;
      }

      // Cmd/Ctrl+Shift+F: Focus mode
      if (isMod && event.shiftKey && event.key === 'F') {
        event.preventDefault();
        toggleFocusMode();
        return;
      }

      // Cmd/Ctrl+S: Save
      if (isMod && event.key === 's') {
        event.preventDefault();
        onSave?.();
        return;
      }

      // Formatting shortcuts (only when format handler provided)
      if (onFormat) {
        // Cmd/Ctrl+B: Bold
        if (isMod && event.key === 'b') {
          event.preventDefault();
          onFormat('bold');
          return;
        }

        // Cmd/Ctrl+I: Italic
        if (isMod && event.key === 'i') {
          event.preventDefault();
          onFormat('italic');
          return;
        }

        // Cmd/Ctrl+L: Link
        if (isMod && event.key === 'l') {
          event.preventDefault();
          onFormat('link');
          return;
        }
      }
    },
    [
      disabled,
      isModKey,
      onOpenNote,
      onCommandPalette,
      onFormat,
      onSave,
      setMode,
      toggleFocusMode,
    ]
  );

  /**
   * Register keyboard event listener
   */
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return {
    isModKey,
  };
}
