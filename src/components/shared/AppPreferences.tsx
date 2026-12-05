'use client';

import { ThemeProvider } from 'next-themes';
import { type ReactNode, useEffect } from 'react';

import { Tooltip } from '@/components/ui/Tooltip';
import { preloadSounds } from '@/lib/sounds';

type Props = { children: ReactNode };

export function AppPreferences({ children }: Props) {
  useEffect(preloadSounds, []);

  return (
    <ThemeProvider
      attribute="data-color-scheme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Tooltip.Provider>{children}</Tooltip.Provider>
    </ThemeProvider>
  );
}
