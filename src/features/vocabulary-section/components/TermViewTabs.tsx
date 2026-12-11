'use client';

import { type ReactNode, useState } from 'react';

import { Tabs } from '@/components/ui/Tabs';
import { playSound } from '@/lib/sounds';

import { termViews } from '../data/term.views';
import type { TermView } from '../types/term-view.types';

type Props = { className?: string; children: ReactNode };

export function TermViewTabs({ className, children }: Props) {
  const [shownView, setShownView] = useState<TermView>('plates');

  return (
    <Tabs
      value={shownView}
      onValueChange={view => {
        if (!isTermView(view)) return;
        setShownView(view);
        playSound('viewChanged');
      }}
      data-view={shownView}
      className="group/term-view"
    >
      <div className={className}>{children}</div>
    </Tabs>
  );
}

function isTermView(value: unknown): value is TermView {
  return termViews.some(({ view }) => view === value);
}
