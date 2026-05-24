import React from 'react';

interface ToolbarProps {
  onStartPresentation: () => void;
  onToggleGrid: () => void;
  onToggleSpeaker: () => void;
  isGridActive: boolean;
  slideCount: number;
  children?: React.ReactNode;
}

/**
 * Top toolbar with presentation controls and slots for theme selector / export menu.
 */
export const Toolbar: React.FC<ToolbarProps> = ({
  onStartPresentation,
  onToggleGrid,
  onToggleSpeaker,
  isGridActive,
  slideCount,
  children,
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <span className="toolbar-brand">DeckCraft</span>
        <span className="toolbar-separator">|</span>
        <span className="toolbar-info">{slideCount} slides</span>
      </div>
      <div className="toolbar-center">
        {children}
      </div>
      <div className="toolbar-right">
        <button
          className={`toolbar-btn ${isGridActive ? 'toolbar-btn-active' : ''}`}
          onClick={onToggleGrid}
          title="Toggle slide grid (G)"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <rect x="1" y="1" width="6" height="6" rx="1" />
            <rect x="9" y="1" width="6" height="6" rx="1" />
            <rect x="1" y="9" width="6" height="6" rx="1" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
          </svg>
          <span>Grid</span>
        </button>
        <button
          className="toolbar-btn"
          onClick={onToggleSpeaker}
          title="Speaker mode (S)"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a1 1 0 0 0-1 1v5H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h4v3a1 1 0 1 0 2 0v-3h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H9V2a1 1 0 0 0-1-1z" />
          </svg>
          <span>Speaker</span>
        </button>
        <button
          className="toolbar-btn toolbar-btn-primary"
          onClick={onStartPresentation}
          title="Start presentation (F5)"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 2.5v11l9-5.5-9-5.5z" />
          </svg>
          <span>Present</span>
        </button>
      </div>
    </div>
  );
};
