'use client';

import { IconAlignLeft, IconList, IconPhoto } from '@tabler/icons-react';
import { type ReactNode, useState } from 'react';

import { Tabs } from '@/components/ui/Tabs';
import { Tooltip } from '@/components/ui/Tooltip';
import { playSound } from '@/lib/sounds';

import type { TermView } from '../types/term-view.types';

const termViews = [
  { view: 'plates', label: 'With images', Icon: IconPhoto },
  { view: 'text', label: 'Text only', Icon: IconAlignLeft },
  { view: 'names', label: 'Terms only', Icon: IconList },
] as const satisfies { view: TermView; label: string; Icon: unknown }[];

type Props = { children: ReactNode };

export function TermViewTabs({ children }: Props) {
  const [shownView, setShownView] = useState<TermView>('plates');

  return (
    <Tabs
      orientation="vertical"
      value={shownView}
      onValueChange={view => {
        if (!isTermView(view)) return;
        setShownView(view);
        playSound('viewChanged');
      }}
      data-view={shownView}
      className="group/term-view min-w-0 flex-1"
    >
      <div className="z-30 self-start sticky-below-site-header xl:-mr-2 xl:w-0">
        <div className="xl:absolute xl:right-full xl:mr-6">
          <Tabs.List aria-label="Show terms with or without images">
            {termViews.map(({ view, label, Icon }) => (
              <Tooltip key={view}>
                <Tooltip.Trigger
                  render={
                    <Tabs.Trigger value={view} size="icon" aria-label={label} />
                  }
                >
                  <Icon aria-hidden />
                </Tooltip.Trigger>
                <Tooltip.Content side="left">{label}</Tooltip.Content>
              </Tooltip>
            ))}
          </Tabs.List>
        </div>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </Tabs>
  );
}

function isTermView(value: unknown): value is TermView {
  return termViews.some(({ view }) => view === value);
}
