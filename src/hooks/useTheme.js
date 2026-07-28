import { useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'mytripraja-theme'; // 'light' | 'dark' | 'system'

function getSystemPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function resolveIsDark(mode) {
  return mode === 'system' ? getSystemPrefersDark() : mode === 'dark';
}

/**
 * Three-way theme: 'light' | 'dark' | 'system' (default). Applies/removes
 * the `dark` class on <html> so Tailwind's `dark:` variants work, and
 * keeps following the OS setting live while in 'system' mode (e.g. the
 * phone switches to dark mode at sunset).
 */
export function useTheme() {
  const [mode, setModeState] = useState(() => localStorage.getItem(STORAGE_KEY) || 'system');

  useEffect(() => {
    const apply = () => {
      document.documentElement.classList.toggle('dark', resolveIsDark(mode));
    };
    apply();

    if (mode === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
    return undefined;
  }, [mode]);

  const setMode = useCallback((next) => {
    localStorage.setItem(STORAGE_KEY, next);
    setModeState(next);
  }, []);

  return { mode, setMode, isDark: resolveIsDark(mode) };
}
