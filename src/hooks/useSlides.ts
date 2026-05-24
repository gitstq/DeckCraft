import { useState, useCallback, useEffect, useRef } from 'react';
import { parseMarkdown } from '../utils/parser';
import { defaultSlides } from '../utils/defaultSlides';
import { useLocalStorage } from './useLocalStorage';
import type { Slide } from '../types';

const STORAGE_KEY = 'deckcraft-markdown';

/**
 * Hook for managing slides: parsing markdown, auto-saving, and updating.
 */
export function useSlides() {
  const [savedMarkdown, setSavedMarkdown] = useLocalStorage<string>(
    STORAGE_KEY,
    defaultSlides,
  );
  const [markdown, setMarkdown] = useState<string>(savedMarkdown);
  const [slides, setSlides] = useState<Slide[]>(() =>
    parseMarkdown(savedMarkdown),
  );

  // Debounce timer for auto-save
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Update slides whenever markdown changes
  const updateMarkdown = useCallback((newMarkdown: string) => {
    setMarkdown(newMarkdown);
    setSlides(parseMarkdown(newMarkdown));

    // Debounce save to localStorage (300ms)
    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
    }
    saveTimer.current = setTimeout(() => {
      setSavedMarkdown(newMarkdown);
    }, 300);
  }, [setSavedMarkdown]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
      }
    };
  }, []);

  return { markdown, slides, updateMarkdown };
}
