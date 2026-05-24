import React from 'react';

interface SlideCounterProps {
  current: number;
  total: number;
}

/**
 * Displays the current slide number and total slide count.
 */
export const SlideCounter: React.FC<SlideCounterProps> = ({ current, total }) => {
  return (
    <div className="slide-counter">
      {current} / {total}
    </div>
  );
};
