import { Moon, Sun } from 'lucide-react';

/**
 * Icon button that switches between the dark and light theme.
 */
export default function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${nextTheme} theme`;

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle__icon" key={theme} aria-hidden="true">
        {theme === 'dark' ? (
          <Sun size={18} strokeWidth={1.8} />
        ) : (
          <Moon size={18} strokeWidth={1.8} />
        )}
      </span>
    </button>
  );
}
