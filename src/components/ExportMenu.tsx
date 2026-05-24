import React, { useState, useRef, useEffect } from 'react';
import type { Slide } from '../types';
import { exportToHTML, exportToPDF } from '../utils/export';

interface ExportMenuProps {
  slides: Slide[];
  themeId: string;
}

/**
 * Export dropdown menu with options for HTML and PDF export.
 */
export const ExportMenu: React.FC<ExportMenuProps> = ({ slides, themeId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExportHTML = () => {
    const html = exportToHTML(slides, themeId);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deckcraft-presentation.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setIsOpen(false);
  };

  const handleExportPDF = () => {
    exportToPDF();
    setIsOpen(false);
  };

  return (
    <div className="export-menu" ref={menuRef}>
      <button
        className="toolbar-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Export presentation"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 1v9m0 0l-3-3m3 3l3-3M2 12v2h12v-2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Export</span>
      </button>
      {isOpen && (
        <div className="export-dropdown">
          <button className="export-option" onClick={handleExportHTML}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 1h8l3 3v10a1 1 0 01-1 1H2a1 1 0 01-1-1V2a1 1 0 011-1h2zm1 0v3h6V1H5zM3 7h10v7H3V7z" />
            </svg>
            Export as HTML
          </button>
          <button className="export-option" onClick={handleExportPDF}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 1h8l3 3v10a1 1 0 01-1 1H2a1 1 0 01-1-1V2a1 1 0 011-1h2zm1 0v3h6V1H5z" />
            </svg>
            Export as PDF
          </button>
        </div>
      )}
    </div>
  );
};
