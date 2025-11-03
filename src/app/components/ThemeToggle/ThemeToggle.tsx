'use client';

import { useState } from 'react';
import Toggle from '../Toggle';
import { ThemeToggleProps } from './ThemeToggle.types';

const ThemeToggle: React.FC<ThemeToggleProps> = (props) => {
  const { value } = props;

  const [isDark, setIsDark] = useState(
    () =>
      value ||
      (typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark')),
  );

  const toggleTheme = (checked: boolean) => {
    const nextTheme = checked ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', checked);
    document.cookie = `theme=${nextTheme}; path=/; max-age=31536000`;
    setIsDark(checked);
  };

  return (
    <Toggle
      checked={isDark}
      onChange={(e) => toggleTheme(e.target.checked)}
      aria-label="Toggle dark mode"
    />
  );
};

export default ThemeToggle;
