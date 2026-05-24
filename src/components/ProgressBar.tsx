import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

/**
 * Slide progress indicator bar shown during presentation.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = total > 0 ? ((current + 1) / total) * 100 : 0;

  return (
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};
