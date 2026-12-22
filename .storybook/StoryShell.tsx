import { useTheme } from 'next-themes';
import { type ReactNode, useEffect } from 'react';

import { AppPreferences } from '@/components/shared/AppPreferences';
import { Toaster } from '@/components/ui/Toaster';

type Props = { theme: string; story: ReactNode };

export function StoryShell({ theme, story }: Props) {
  return (
    <AppPreferences>
      <ToolbarTheme theme={theme} />
      {story}
      <Toaster />
    </AppPreferences>
  );
}

type ToolbarThemeProps = { theme: string };

function ToolbarTheme({ theme }: ToolbarThemeProps) {
  const { setTheme } = useTheme();
  useEffect(() => {
    setTheme(theme);
  }, [setTheme, theme]);
  return null;
}
