import React from 'react';
import { themes } from '../utils/themes';

interface ThemeSelectorProps {
  currentTheme: string;
  onThemeChange: (themeId: string) => void;
}

/**
 * Theme picker dropdown that shows all available themes with color previews.
 */
export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  const current = themes.find((t) => t.id === currentTheme) || themes[0];

  return (
    <div className="theme-selector">
      <label className="theme-label" htmlFor="theme-select">
        Theme:
      </label>
      <select
        id="theme-select"
        className="theme-select"
        value={currentTheme}
        onChange={(e) => onThemeChange(e.target.value)}
      >
        {themes.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.name}
          </option>
        ))}
      </select>
      <div className={`theme-preview-dot theme-dot-${current.id}`} />
    </div>
  );
};
