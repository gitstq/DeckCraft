import type { Theme } from '../types';

/**
 * All built-in themes for DeckCraft.
 * Each theme is applied as a CSS class on the slide container.
 */
export const themes: Theme[] = [
  { id: 'default', name: 'Default', className: 'theme-default' },
  { id: 'dark', name: 'Dark', className: 'theme-dark' },
  { id: 'ocean', name: 'Ocean', className: 'theme-ocean' },
  { id: 'forest', name: 'Forest', className: 'theme-forest' },
  { id: 'sunset', name: 'Sunset', className: 'theme-sunset' },
];

/**
 * Get a theme by its ID. Falls back to the default theme.
 */
export function getThemeById(id: string): Theme {
  return themes.find((t) => t.id === id) || themes[0];
}
