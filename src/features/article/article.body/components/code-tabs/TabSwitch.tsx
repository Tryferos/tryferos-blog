'use client';

import type { ReactNode } from 'react';

import { Tabs } from '@/components/ui/Tabs';

type Tab = { label: string; content: ReactNode };

type Props = { tabs: Tab[] };

export function TabSwitch({ tabs }: Props) {
  const [firstTab] = tabs;

  return (
    <Tabs defaultValue={firstTab?.label} className="my-6">
      <Tabs.List>
        {tabs.map(({ label }) => (
          <Tabs.Trigger key={label} value={label}>
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map(({ label, content }) => (
        <Tabs.Content
          key={label}
          value={label}
          className="*:first:mt-0 *:last:mb-0"
        >
          {content}
        </Tabs.Content>
      ))}
    </Tabs>
  );
}
