import { useEffect, useCallback } from 'react';

/**
 * Hook for handling keyboard shortcuts throughout the application.
 */
export function useKeyboard(
  handlers: {
    onNext?: () => void;
    onPrev?: () => void;
    onEscape?: () => void;
    onStartPresentation?: () => void;
    onToggleGrid?: () => void;
    onToggleSpeaker?: () => void;
  },
  isActive: boolean = true,
) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isActive) return;

      // Ignore keyboard events when typing in a textarea or input
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'INPUT' ||
        target.isContentEditable
      ) {
        // Only handle Escape in editor
        if (e.key === 'Escape' && handlers.onEscape) {
          handlers.onEscape();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          handlers.onNext?.();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handlers.onPrev?.();
          break;
        case 'Escape':
          e.preventDefault();
          handlers.onEscape?.();
          break;
        case 'F5':
          e.preventDefault();
          handlers.onStartPresentation?.();
          break;
        case 'g':
        case 'G':
          handlers.onToggleGrid?.();
          break;
        case 's':
        case 'S':
          handlers.onToggleSpeaker?.();
          break;
      }
    },
    [isActive, handlers],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
}
