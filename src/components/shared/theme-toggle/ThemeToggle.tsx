'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from 'next-themes';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { IconButton } from '@/components/shared/IconButton';
import { playSound } from '@/lib/sounds';
import { pullBlanket } from '@/lib/pull-blanket';
import { cn } from 'cn';
import { ThemeBlanket } from './ThemeBlanket';

const themes = { light: 'light', dark: 'dark' } as const;

type Props = { isRaised?: boolean };

export function ThemeToggle({ isRaised = false }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const [takeover, setTakeover] = useState<keyof typeof themes>();
  const blanket = useRef<SVGSVGElement>(null);
  const next = resolvedTheme === themes.dark ? themes.light : themes.dark;

  async function toggle(button: HTMLButtonElement) {
    const busy =
      takeover !== undefined || button.hasAttribute('data-theme-launch');
    if (busy) return;
    playSound('themeChanged');
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const supported =
      typeof document.startViewTransition === 'function' &&
      'pseudoElement' in KeyframeEffect.prototype &&
      CSS.supports('d', 'path("M0 0")');
    const icon = Array.from(button.querySelectorAll('svg')).find(
      element => element.getClientRects().length > 0,
    );
    if (reduced || !supported || !icon) {
      setTheme(next);
      return;
    }
    const bounds = icon.getBoundingClientRect();
    button.setAttribute('data-theme-launch', '');
    const transition = document.startViewTransition(() => {
      button.removeAttribute('data-theme-launch');
      flushSync(() => {
        setTheme(next);
        setTakeover(next);
      });
    });
    try {
      await transition.ready;
      const svg = blanket.current;
      if (svg) pullBlanket(svg, bounds, next === themes.dark);
    } catch {
      transition.skipTransition();
    }
    await transition.finished;
    setTakeover(undefined);
  }

  return (
    <>
      <IconButton
        variant={isRaised ? 'playback' : 'subtle'}
        size={isRaised ? 'icon-field' : 'icon-playback'}
        tooltip="Toggle theme"
        onClick={event => {
          void toggle(event.currentTarget);
        }}
        className={cn(!isRaised && '-mr-2.5')}
      >
        <IconMoon aria-hidden className="size-5 dark:hidden" />
        <IconSun aria-hidden className="hidden size-5 dark:block" />
      </IconButton>
      {takeover !== undefined && (
        <ThemeBlanket ref={blanket} night={takeover === themes.dark} />
      )}
    </>
  );
}
