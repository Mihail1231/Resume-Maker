'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  compact?: boolean;
}

export default function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isLight = mounted && theme === 'light';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-testid="theme-toggle"
      aria-label={isLight ? 'Switch to Night (Dark) Mode' : 'Switch to Day (Light) Mode'}
      title={isLight ? 'Switch to Night (Dark) Mode' : 'Switch to Day (Light) Mode'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface text-text-secondary hover:text-text-primary hover:border-border-light transition-colors cursor-pointer no-print print:hidden ${
        compact ? 'px-2.5 py-2 text-xs font-semibold' : 'px-3 py-2 text-xs font-semibold'
      }`}
    >
      {isLight ? (
        <>
          <Moon className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span className={compact ? 'hidden xl:inline' : 'hidden sm:inline'}>Night</span>
        </>
      ) : (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className={compact ? 'hidden xl:inline' : 'hidden sm:inline'}>Day</span>
        </>
      )}
    </button>
  );
}
