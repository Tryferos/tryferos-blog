'use client';

import { useTheme } from 'next-themes';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { IconButton } from '@/components/shared/IconButton';
import { blanketMotion } from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';
import * as blanketModel from '@/models/blanket.model';
import { ThemeBlanket } from './ThemeBlanket';
import { ThemeMascot } from './ThemeMascot';

const themes = { light: 'light', dark: 'dark' } as const;

export function ThemeToggle() {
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
        variant="subtle"
        tooltip="Toggle theme"
        onClick={event => {
          void toggle(event.currentTarget);
        }}
        className="-mr-2.5 size-11"
      >
        <ThemeMascot night className="size-7 dark:hidden" />
        <ThemeMascot night={false} className="hidden size-7 dark:block" />
      </IconButton>
      {takeover !== undefined && (
        <ThemeBlanket ref={blanket} night={takeover === themes.dark} />
      )}
    </>
  );
}

function pullBlanket(svg: SVGSVGElement, icon: DOMRect, night: boolean) {
  const { width, height } = svg.getBoundingClientRect();
  const frames = blanketModel.timeline({ width, height, icon, night });
  const timing = {
    duration: night
      ? blanketMotion.downMilliseconds
      : blanketMotion.upMilliseconds,
    fill: 'both',
  } as const;
  const parts = ['head', 'eyes', 'hands', 'arms', 'strain'] as const;
  for (const part of parts) {
    const layer = svg.querySelector(`[data-${part}]`);
    layer?.animate(
      frames.map(frame => frame[part]),
      timing,
    );
  }
  const stitches = frames.map(frame => frame.hem);
  for (const path of svg.querySelectorAll('[data-hem] path')) {
    path.animate(stitches, timing);
  }
  document.documentElement.animate(
    frames.map(frame => frame.clip),
    {
      ...timing,
      pseudoElement: '::view-transition-old(root)',
    },
  );
}
