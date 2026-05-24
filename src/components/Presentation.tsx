import React, { useEffect, useCallback, useState } from 'react';
import type { Slide } from '../types';
import { SlidePreview } from './SlidePreview';
import { ProgressBar } from './ProgressBar';
import { SlideCounter } from './SlideCounter';

interface PresentationProps {
  slides: Slide[];
  themeClassName: string;
  currentSlide: number;
  onNext: () => void;
  onPrev: () => void;
  onExit: () => void;
}

/**
 * Full-screen presentation mode with keyboard navigation.
 */
export const Presentation: React.FC<PresentationProps> = ({
  slides,
  themeClassName,
  currentSlide,
  onNext,
  onPrev,
  onExit,
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Handle keyboard navigation within the presentation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          if (!isTransitioning) {
            setIsTransitioning(true);
            onNext();
            setTimeout(() => setIsTransitioning(false), 300);
          }
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          if (!isTransitioning) {
            setIsTransitioning(true);
            onPrev();
            setTimeout(() => setIsTransitioning(false), 300);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onExit();
          break;
        case 'Home':
          e.preventDefault();
          break;
        case 'End':
          e.preventDefault();
          break;
      }
    },
    [onNext, onPrev, onExit, isTransitioning],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    // Prevent scroll during presentation
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  // Handle click navigation
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const windowWidth = window.innerWidth;
      const clickX = e.clientX;

      if (clickX < windowWidth / 3) {
        onPrev();
      } else if (clickX > (windowWidth * 2) / 3) {
        onNext();
      }
    },
    [onNext, onPrev],
  );

  if (slides.length === 0) return null;

  const currentSlideData = slides[currentSlide];

  return (
    <div className="presentation-overlay" onClick={handleClick}>
      <div className={`presentation-slide ${themeClassName}`}>
        <SlidePreview slide={currentSlideData} themeClassName={themeClassName} isActive />
      </div>
      <ProgressBar current={currentSlide} total={slides.length} />
      <SlideCounter current={currentSlide + 1} total={slides.length} />
      <button
        className="presentation-exit-btn"
        onClick={(e) => {
          e.stopPropagation();
          onExit();
        }}
        title="Exit presentation (Esc)"
      >
        Exit
      </button>
    </div>
  );
};
