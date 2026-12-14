'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import { Column } from '@/components/shared/Column';
import { Tabs } from '@/components/ui/Tabs';
import { playSound } from '@/lib/sounds';

import { termViews } from '../data/term.views';
import { holdScrollAnchor } from '../lib/hold-scroll-anchor';
import type { TermView } from '../types/term-view.types';

type Props = { className?: string; children: ReactNode };

export function TermViewTabs({ className, children }: Props) {
  const [shownView, setShownView] = useState<TermView>('plates');
  const contentRef = useRef<HTMLDivElement>(null);
  const stopHold = useRef<() => void>(undefined);

  useEffect(
    () => () => {
      stopHold.current?.();
    },
    [],
  );

  return (
    <Tabs
      value={shownView}
      onValueChange={view => {
        if (!isTermView(view)) return;
        stopHold.current?.();
        stopHold.current = contentRef.current
          ? holdScrollAnchor(contentRef.current)
          : undefined;
        setShownView(view);
        playSound('viewChanged');
      }}
      data-view={shownView}
      className="group/term-view"
    >
      <Column ref={contentRef} gap="xl" className={className}>
        {children}
      </Column>
    </Tabs>
  );
}

function isTermView(value: unknown): value is TermView {
  return termViews.some(({ view }) => view === value);
}
