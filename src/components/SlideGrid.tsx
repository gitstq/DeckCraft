import React from 'react';
import type { Slide } from '../types';
import { SlidePreview } from './SlidePreview';

interface SlideGridProps {
  slides: Slide[];
  themeClassName: string;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

/**
 * Thumbnail grid view of all slides for quick navigation.
 */
export const SlideGrid: React.FC<SlideGridProps> = ({
  slides,
  themeClassName,
  currentSlide,
  onSelectSlide,
}) => {
  return (
    <div className="slide-grid">
      <div className="slide-grid-header">
        <h2>Slide Overview</h2>
        <span className="slide-grid-count">{slides.length} slides</span>
      </div>
      <div className="slide-grid-body">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide-grid-item ${index === currentSlide ? 'grid-item-active' : ''}`}
            onClick={() => onSelectSlide(index)}
          >
            <div className="slide-grid-thumbnail">
              <SlidePreview
                slide={slide}
                themeClassName={themeClassName}
                scale={0.25}
              />
            </div>
            <div className="slide-grid-label">Slide {index + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
