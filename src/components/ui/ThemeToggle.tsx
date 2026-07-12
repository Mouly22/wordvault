'use client';

import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/lib/theme-context';

interface ThemeToggleProps {
  collapsed?: boolean;
}

export function ThemeToggle({ collapsed = false }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const options = [
    { value: 'light' as const, icon: Sun, label: 'Light' },
    { value: 'dark' as const, icon: Moon, label: 'Dark' },
    { value: 'system' as const, icon: Monitor, label: 'System' },
  ];

  // Collapsed: single button that cycles light → dark → system
  if (collapsed) {
    const CurrentIcon = resolvedTheme === 'dark' ? Moon : Sun;
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
    return (
      <button
        onClick={() => setTheme(next)}
        title={`Theme: ${theme}`}
        className="w-full flex items-center justify-center p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        <CurrentIcon className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="flex items-center bg-muted rounded-xl p-1 gap-0.5">
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          title={label}
          className={`flex-1 flex items-center justify-center p-2 rounded-lg transition-colors ${
            theme === value
              ? 'bg-card text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}
