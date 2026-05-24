/** Represents a single parsed slide */
export interface Slide {
  /** The raw markdown content of the slide (without notes) */
  content: string;
  /** The rendered HTML of the slide */
  html: string;
  /** Speaker notes for this slide (may be empty) */
  notes: string;
}

/** Available application views */
export type AppView = 'editor' | 'grid' | 'presentation' | 'speaker';

/** Theme definition */
export interface Theme {
  /** Unique theme identifier */
  id: string;
  /** Display name */
  name: string;
  /** CSS class name applied to the slide container */
  className: string;
}

/** Presentation state managed by usePresentation hook */
export interface PresentationState {
  /** Index of the current slide (0-based) */
  currentSlide: number;
  /** Whether presentation mode is active */
  isActive: boolean;
  /** Which view is currently displayed */
  view: AppView;
}

/** Presentation actions */
export interface PresentationActions {
  /** Navigate to the next slide */
  nextSlide: () => void;
  /** Navigate to the previous slide */
  prevSlide: () => void;
  /** Jump to a specific slide by index */
  goToSlide: (index: number) => void;
  /** Start presentation from the first slide */
  startPresentation: () => void;
  /** Exit presentation mode */
  exitPresentation: () => void;
  /** Set the current view */
  setView: (view: AppView) => void;
  /** Toggle between editor and grid view */
  toggleGrid: () => void;
  /** Start speaker mode */
  startSpeakerMode: () => void;
}
