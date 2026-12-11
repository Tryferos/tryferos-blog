'use client';

import { IconAlignLeft, IconPhoto } from '@tabler/icons-react';
import { type ReactNode, useState } from 'react';

import { Tabs } from '@/components/ui/Tabs';

import type { TermView } from '../types/term-view.types';

const termViews = [
  { view: 'plates', label: 'With images', Icon: IconPhoto },
  { view: 'text', label: 'Text only', Icon: IconAlignLeft },
] as const satisfies { view: TermView; label: string; Icon: unknown }[];

type Props = { children: ReactNode };

export function TermViewTabs({ children }: Props) {
  const [shownView, setShownView] = useState<TermView>('plates');

  return (
    <Tabs
      value={shownView}
      onValueChange={view => {
        if (isTermView(view)) setShownView(view);
      }}
      data-view={shownView}
      className="group/term-view"
    >
      <div className="z-30 w-fit sticky-below-site-header">
        <Tabs.List aria-label="Show terms with or without images">
          {termViews.map(({ view, label, Icon }) => (
            <Tabs.Trigger key={view} value={view}>
              <Icon aria-hidden />
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>
      <div className="mt-8">{children}</div>
    </Tabs>
  );
}

function isTermView(value: unknown): value is TermView {
  return termViews.some(({ view }) => view === value);
}
