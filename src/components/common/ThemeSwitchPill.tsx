import { useEffect, useRef } from 'react';
import './pillMode.js';
import type { PillModeElement } from './pillMode.js';

interface ThemeSwitchPillProps {
  isDark: boolean;
  onChange: (isDark: boolean) => void;
  className?: string;
}

export function ThemeSwitchPill({ isDark, onChange, className = '' }: ThemeSwitchPillProps) {
  const ref = useRef<PillModeElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleThemeChange = (e: Event) => {
      const custom = e as CustomEvent<{ isDark: boolean }>;
      if (typeof custom.detail?.isDark === 'boolean') {
        onChange(custom.detail.isDark);
      }
    };

    el.addEventListener('theme-change', handleThemeChange);
    return () => {
      el.removeEventListener('theme-change', handleThemeChange);
    };
  }, [onChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dark = isDark;
  }, [isDark]);

  return (
    <pill-mode
      ref={ref}
      compact=""
      dark={isDark ? '' : undefined}
      className={`block ${className}`}
      style={{ width: '104px', height: '44px' }}
    />
  );
}
