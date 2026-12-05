'use client';

import { type ReactNode, useState } from 'react';

import { IconButton } from '@/components/shared/IconButton';
import { Column } from '@/components/shared/Column';

type Tab = { label: string; icon: ReactNode; content: ReactNode };

type Props = { tabs: Tab[] };

export function TabSwitch({ tabs }: Props) {
  const [firstTab] = tabs;
  const [shownLabel, setShownLabel] = useState(firstTab?.label);
  const shownTab = tabs.find(({ label }) => label === shownLabel);

  return (
    <div className="my-6 flex gap-3">
      <Column gap="sm">
        {tabs.map(({ label, icon }) => {
          const isShown = label === shownLabel;
          return (
            <IconButton
              key={label}
              tooltip={label}
              variant={isShown ? 'secondary' : 'ghost'}
              aria-pressed={isShown}
              onClick={() => {
                setShownLabel(label);
              }}
            >
              {icon}
            </IconButton>
          );
        })}
      </Column>
      <div className="min-w-0 flex-1 *:first:mt-0 *:last:mb-0">
        {shownTab?.content}
      </div>
    </div>
  );
}
