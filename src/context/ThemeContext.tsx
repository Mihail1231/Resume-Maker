'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AppTheme = 'dark' | 'light';

export const ROLEFIT_THEME_STORAGE_KEY = 'rolefit_theme';

interface ThemeContextValue {
  theme: AppTheme;
  mounted: boolean;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function applyThemeToDocument(theme: AppTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      let resolved: AppTheme = 'dark';
      try {
        const stored = localStorage.getItem(ROLEFIT_THEME_STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') {
          resolved = stored;
        } else {
          const domAttr = document.documentElement.getAttribute('data-theme');
          if (domAttr === 'light' || domAttr === 'dark') {
            resolved = domAttr;
          }
        }
      } catch {
        // ignore storage errors
      }
      applyThemeToDocument(resolved);
      setThemeState(resolved);
      setMounted(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const setTheme = useCallback((nextTheme: AppTheme) => {
    setThemeState(nextTheme);
    applyThemeToDocument(nextTheme);
    try {
      localStorage.setItem(ROLEFIT_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: AppTheme = prev === 'dark' ? 'light' : 'dark';
      applyThemeToDocument(next);
      try {
        localStorage.setItem(ROLEFIT_THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
