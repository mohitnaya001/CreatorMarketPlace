import { useEffect, useState } from 'react';

const MODES = ['system', 'light', 'dark'];
const ICONS = { system: '◐', light: '☀', dark: '☾' };
const LABELS = { system: 'System theme', light: 'Light theme', dark: 'Dark theme' };

function applyTheme(mode) {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'system' && systemDark);
  document.documentElement.classList.toggle('dark', isDark);
}

export default function ThemeToggle() {
  const [mode, setMode] = useState(() => localStorage.getItem('creatorhub-theme') || 'system');

  useEffect(() => {
    applyTheme(mode);
    localStorage.setItem('creatorhub-theme', mode);

    // If mode is "system", follow live phone/laptop theme changes
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if (mode === 'system') applyTheme('system'); };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [mode]);

  const nextMode = () => setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);

  return (
    <button
      type="button"
      onClick={nextMode}
      aria-label={LABELS[mode]}
      title={LABELS[mode]}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-brand-50 text-lg text-brand-600 transition hover:bg-brand-100 active:scale-95"
    >
      {ICONS[mode]}
    </button>
  );
}