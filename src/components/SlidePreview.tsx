import React from 'react';
import type { Slide } from '../types';

interface SlidePreviewProps {
  slide: Slide;
  themeClassName: string;
  isActive?: boolean;
  onClick?: () => void;
  scale?: number;
}

/**
 * Renders a single slide with the given theme applied.
 */
export const SlidePreview: React.FC<SlidePreviewProps> = ({
  slide,
  themeClassName,
  isActive = false,
  onClick,
  scale = 1,
}) => {
  return (
    <div
      className={`slide-preview ${themeClassName} ${isActive ? 'slide-active' : ''}`}
      onClick={onClick}
      style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
    >
      <div
        className="slide-content"
        dangerouslySetInnerHTML={{ __html: slide.html }}
      />
    </div>
  );
};
