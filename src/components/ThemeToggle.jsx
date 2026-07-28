import { Sun, Moon, Monitor } from 'lucide-react';

const OPTIONS = [
  { key: 'light', icon: Sun, label: 'Light' },
  { key: 'dark', icon: Moon, label: 'Dark' },
  { key: 'system', icon: Monitor, label: 'System' },
];

/**
 * @param {{ mode: string, onChange: (mode: string) => void }} props
 */
export default function ThemeToggle({ mode, onChange }) {
  return (
    <div className="flex rounded-xl border border-black/10 bg-white/80 p-1 dark:border-white/10 dark:bg-white/5">
      {OPTIONS.map(({ key, icon: Icon, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          aria-label={label}
          title={label}
          className={`flex items-center justify-center rounded-lg p-1.5 transition ${
            mode === key
              ? 'bg-brand-ink text-white dark:bg-brand-mist dark:text-brand-ink'
              : 'text-brand-slate/60 hover:bg-black/5 dark:text-brand-mist/50 dark:hover:bg-white/10'
          }`}
        >
          <Icon size={14} />
        </button>
      ))}
    </div>
  );
}
