import React from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle, compact = false }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      aria-pressed={!isDark}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--line-hairline)] bg-[var(--bg-glass-chip)] text-[11px] uppercase tracking-[0.12em] text-[var(--ink-cream)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
    >
      {isDark ? (
        <Sun className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
      )}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
};
