import React, { useCallback, useRef, useEffect } from 'react';

interface EditorProps {
  markdown: string;
  onChange: (markdown: string) => void;
}

/**
 * Markdown editor panel with line numbers and tab support.
 */
export const Editor: React.FC<EditorProps> = ({ markdown, onChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange],
  );

  // Handle Tab key for indentation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newValue =
          markdown.substring(0, start) + '  ' + markdown.substring(end);
        onChange(newValue);

        // Restore cursor position after React re-render
        requestAnimationFrame(() => {
          textarea.selectionStart = start + 2;
          textarea.selectionEnd = start + 2;
        });
      }
    },
    [markdown, onChange],
  );

  // Sync scroll between textarea and line numbers
  const handleScroll = useCallback(() => {
    const textarea = textareaRef.current;
    const lineNumbers = lineNumbersRef.current;
    if (textarea && lineNumbers) {
      lineNumbers.scrollTop = textarea.scrollTop;
    }
  }, []);

  // Calculate line count
  const lineCount = markdown.split('\n').length;

  // Focus textarea on mount
  useEffect(() => {
    // Do not auto-focus to avoid stealing focus on page load
  }, []);

  return (
    <div className="editor-container">
      <div className="editor-header">
        <span className="editor-title">Markdown</span>
        <span className="editor-info">{lineCount} lines</span>
      </div>
      <div className="editor-body">
        <div className="line-numbers" ref={lineNumbersRef}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i + 1}>{i + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          value={markdown}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          spellCheck={false}
          placeholder="Write your slides in Markdown..."
        />
      </div>
    </div>
  );
};
