import React, { useMemo } from 'react';
import { Editor } from './components/Editor';
import { SlidePreview } from './components/SlidePreview';
import { SlideGrid } from './components/SlideGrid';
import { Presentation } from './components/Presentation';
import { SpeakerMode } from './components/SpeakerMode';
import { Toolbar } from './components/Toolbar';
import { ThemeSelector } from './components/ThemeSelector';
import { ExportMenu } from './components/ExportMenu';
import { useSlides } from './hooks/useSlides';
import { usePresentation } from './hooks/usePresentation';
import { useKeyboard } from './hooks/useKeyboard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getThemeById } from './utils/themes';
import './App.css';

const App: React.FC = () => {
  const { markdown, slides, updateMarkdown } = useSlides();
  const presentation = usePresentation(slides.length);

  const [themeId, setThemeId] = useLocalStorage<string>('deckcraft-theme', 'default');
  const theme = useMemo(() => getThemeById(themeId), [themeId]);

  // Keyboard shortcuts
  useKeyboard(
    useMemo(
      () => ({
        onNext: presentation.nextSlide,
        onPrev: presentation.prevSlide,
        onEscape: presentation.exitPresentation,
        onStartPresentation: presentation.startPresentation,
        onToggleGrid: presentation.toggleGrid,
        onToggleSpeaker: presentation.startSpeakerMode,
      }),
      [
        presentation.nextSlide,
        presentation.prevSlide,
        presentation.exitPresentation,
        presentation.startPresentation,
        presentation.toggleGrid,
        presentation.startSpeakerMode,
      ],
    ),
    presentation.isActive,
  );

  const handleThemeChange = (newThemeId: string) => {
    setThemeId(newThemeId);
  };

  // Presentation mode
  if (presentation.view === 'presentation') {
    return (
      <Presentation
        slides={slides}
        themeClassName={theme.className}
        currentSlide={presentation.currentSlide}
        onNext={presentation.nextSlide}
        onPrev={presentation.prevSlide}
        onExit={presentation.exitPresentation}
      />
    );
  }

  // Speaker mode
  if (presentation.view === 'speaker') {
    return (
      <SpeakerMode
        slides={slides}
        themeClassName={theme.className}
        currentSlide={presentation.currentSlide}
        onNext={presentation.nextSlide}
        onPrev={presentation.prevSlide}
        onExit={presentation.exitPresentation}
      />
    );
  }

  // Grid view
  if (presentation.view === 'grid') {
    return (
      <div className="app">
        <Toolbar
          onStartPresentation={presentation.startPresentation}
          onToggleGrid={presentation.toggleGrid}
          onToggleSpeaker={presentation.startSpeakerMode}
          isGridActive={true}
          slideCount={slides.length}
        >
          <ThemeSelector currentTheme={themeId} onThemeChange={handleThemeChange} />
          <ExportMenu slides={slides} themeId={themeId} />
        </Toolbar>
        <div className="app-body">
          <SlideGrid
            slides={slides}
            themeClassName={theme.className}
            currentSlide={presentation.currentSlide}
            onSelectSlide={(index) => {
              presentation.goToSlide(index);
              presentation.setView('editor');
            }}
          />
        </div>
      </div>
    );
  }

  // Default: split-pane editor view
  const currentSlideData = slides[presentation.currentSlide];

  return (
    <div className="app">
      <Toolbar
        onStartPresentation={presentation.startPresentation}
        onToggleGrid={presentation.toggleGrid}
        onToggleSpeaker={presentation.startSpeakerMode}
        isGridActive={false}
        slideCount={slides.length}
      >
        <ThemeSelector currentTheme={themeId} onThemeChange={handleThemeChange} />
        <ExportMenu slides={slides} themeId={themeId} />
      </Toolbar>
      <div className="app-body">
        <div className="editor-pane">
          <Editor markdown={markdown} onChange={updateMarkdown} />
        </div>
        <div className="divider" />
        <div className="preview-pane">
          <div className="preview-header">
            <span className="preview-title">Preview</span>
            <span className="preview-info">
              Slide {presentation.currentSlide + 1} of {slides.length}
            </span>
          </div>
          <div className="preview-body">
            {currentSlideData ? (
              <SlidePreview
                slide={currentSlideData}
                themeClassName={theme.className}
                isActive
              />
            ) : (
              <div className="preview-empty">
                <p>Start writing Markdown to see your slides here.</p>
              </div>
            )}
          </div>
          <div className="preview-nav">
            <button
              className="nav-btn"
              onClick={presentation.prevSlide}
              disabled={presentation.currentSlide === 0}
            >
              Previous
            </button>
            <span className="nav-indicator">
              {presentation.currentSlide + 1} / {slides.length}
            </span>
            <button
              className="nav-btn"
              onClick={presentation.nextSlide}
              disabled={presentation.currentSlide >= slides.length - 1}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
