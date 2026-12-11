'use client';

import { Eyebrow } from '@/components/shared/Eyebrow';
import { Tabs } from '@/components/ui/Tabs';
import { Tooltip } from '@/components/ui/Tooltip';

import { termViews } from '../data/term.views';

export function TermViewSwitch() {
  return (
    <div>
      <Eyebrow id="term-view-title" className="mb-3.5">
        View
      </Eyebrow>
      <Tabs.List aria-labelledby="term-view-title">
        {termViews.map(({ view, label, Icon }) => (
          <Tooltip key={view}>
            <Tooltip.Trigger
              render={
                <Tabs.Trigger value={view} size="icon" aria-label={label} />
              }
            >
              <Icon aria-hidden />
            </Tooltip.Trigger>
            <Tooltip.Content side="bottom">{label}</Tooltip.Content>
          </Tooltip>
        ))}
      </Tabs.List>
    </div>
  );
}
