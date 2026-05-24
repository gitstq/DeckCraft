import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Slide } from '../types';
import { SlidePreview } from './SlidePreview';
import { ProgressBar } from './ProgressBar';
import { SlideCounter } from './SlideCounter';

interface SpeakerModeProps {
  slides: Slide[];
  themeClassName: string;
  currentSlide: number;
  onNext: () => void;
  onPrev: () => void;
  onExit: () => void;
}

/**
 * Dual-screen speaker view with current slide, next slide preview, notes, and timer.
 */
export const SpeakerMode: React.FC<SpeakerModeProps> = ({
  slides,
  themeClassName,
  currentSlide,
  onNext,
  onPrev,
  onExit,
}) => {
  const [elapsed, setElapsed] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Timer logic
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const toggleTimer = useCallback(() => {
    setIsTimerRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setElapsed(0);
    setIsTimerRunning(true);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          onNext();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          onPrev();
          break;
        case 'Escape':
          e.preventDefault();
          onExit();
          break;
      }
    },
    [onNext, onPrev, onExit],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (slides.length === 0) return null;

  const currentSlideData = slides[currentSlide];
  const nextSlideData = slides[currentSlide + 1] || null;
  const notes = currentSlideData.notes;

  return (
    <div className="speaker-mode">
      {/* Header */}
      <div className="speaker-header">
        <div className="speaker-timer">
          <span className="timer-display">{formatTime(elapsed)}</span>
          <button className="timer-btn" onClick={toggleTimer} title={isTimerRunning ? 'Pause timer' : 'Resume timer'}>
            {isTimerRunning ? 'Pause' : 'Resume'}
          </button>
          <button className="timer-btn" onClick={resetTimer} title="Reset timer">
            Reset
          </button>
        </div>
        <div className="speaker-controls">
          <SlideCounter current={currentSlide + 1} total={slides.length} />
          <button className="speaker-exit-btn" onClick={onExit}>
            Exit Speaker Mode
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="speaker-body">
        {/* Current slide */}
        <div className="speaker-current">
          <div className="speaker-label">Current Slide</div>
          <div className="speaker-slide-container">
            <SlidePreview slide={currentSlideData} themeClassName={themeClassName} isActive />
          </div>
        </div>

        {/* Right panel: next slide + notes */}
        <div className="speaker-sidebar">
          {/* Next slide preview */}
          <div className="speaker-next">
            <div className="speaker-label">Next Slide</div>
            <div className="speaker-next-container">
              {nextSlideData ? (
                <SlidePreview slide={nextSlideData} themeClassName={themeClassName} scale={0.5} />
              ) : (
                <div className="speaker-no-next">End of presentation</div>
              )}
            </div>
          </div>

          {/* Speaker notes */}
          <div className="speaker-notes">
            <div className="speaker-label">Speaker Notes</div>
            <div className="speaker-notes-content">
              {notes ? (
                <p>{notes}</p>
              ) : (
                <p className="no-notes">No notes for this slide. Add notes using the ??? separator in your Markdown.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar current={currentSlide} total={slides.length} />
    </div>
  );
};
