'use client';

import { Eyebrow } from '@/components/shared/Eyebrow';
import { Spacer } from '@/components/shared/Spacer';
import { Tabs } from '@/components/ui/Tabs';
import { Tooltip } from '@/components/ui/Tooltip';

import { termViews } from '../data/term.views';

export function TermViewSwitch() {
  return (
    <div className="shrink-0">
      <Eyebrow id="term-view-title">View</Eyebrow>
      <Spacer size="md" />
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
