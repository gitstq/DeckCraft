import { useState, useCallback } from 'react';
import type { AppView, PresentationState, PresentationActions } from '../types';

/**
 * Hook for managing presentation state: current slide, active mode, and navigation.
 */
export function usePresentation(totalSlides: number): PresentationState & PresentationActions {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [view, setView] = useState<AppView>('editor');

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(Math.max(0, Math.min(index, totalSlides - 1)));
    },
    [totalSlides],
  );

  const startPresentation = useCallback(() => {
    setIsActive(true);
    setView('presentation');
  }, []);

  const exitPresentation = useCallback(() => {
    setIsActive(false);
    setView('editor');
  }, []);

  const toggleGrid = useCallback(() => {
    setView((prev) => (prev === 'grid' ? 'editor' : 'grid'));
  }, []);

  const startSpeakerMode = useCallback(() => {
    setIsActive(true);
    setView('speaker');
  }, []);

  return {
    currentSlide,
    isActive,
    view,
    nextSlide,
    prevSlide,
    goToSlide,
    startPresentation,
    exitPresentation,
    setView,
    toggleGrid,
    startSpeakerMode,
  };
}
