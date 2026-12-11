'use client';

import { type ReactNode, useRef, useState } from 'react';

import { Tabs } from '@/components/ui/Tabs';
import { playSound } from '@/lib/sounds';

import { termViews } from '../data/term.views';
import { holdScrollAnchor } from '../lib/hold-scroll-anchor';
import type { TermView } from '../types/term-view.types';

type Props = { className?: string; children: ReactNode };

export function TermViewTabs({ className, children }: Props) {
  const [shownView, setShownView] = useState<TermView>('plates');
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <Tabs
      value={shownView}
      onValueChange={view => {
        if (!isTermView(view)) return;
        if (contentRef.current) holdScrollAnchor(contentRef.current);
        setShownView(view);
        playSound('viewChanged');
      }}
      data-view={shownView}
      className="group/term-view"
    >
      <div ref={contentRef} className={className}>
        {children}
      </div>
    </Tabs>
  );
}

function isTermView(value: unknown): value is TermView {
  return termViews.some(({ view }) => view === value);
}
