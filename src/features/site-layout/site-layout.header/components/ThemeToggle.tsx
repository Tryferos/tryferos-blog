'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from 'next-themes';

import { IconButton } from '@/components/shared/IconButton';
import { playSound } from '@/lib/sounds';

const themes = { light: 'light', dark: 'dark' } as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === themes.dark ? themes.light : themes.dark;

  return (
    <IconButton
      variant="subtle"
      tooltip="Toggle theme"
      onClick={() => {
        setTheme(next);
        playSound('themeChanged');
      }}
      className="-mr-2.5 size-11"
    >
      <IconMoon className="size-4.5 dark:hidden" />
      <IconSun className="hidden size-4.5 dark:block" />
    </IconButton>
  );
}
