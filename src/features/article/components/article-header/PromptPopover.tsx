'use client';

import { IconChecklist, IconFileText, IconTerminal } from '@tabler/icons-react';
import { useRef } from 'react';

import { Column } from '@/components/shared/Column';
import { CopySnippet } from '@/components/shared/CopySnippet';
import { Button } from '@/components/ui/Button';
import { Popover } from '@/components/ui/Popover';
import { Tabs } from '@/components/ui/Tabs';
import { copySources } from '@/data/analytics.events';
import type { PublishedArticle } from '@/types/content.types';

const promptKinds = { linter: 'linter', agentsMd: 'agents-md' } as const;

type Props = { prompts: PublishedArticle['prompts'] };

export function PromptPopover({ prompts }: Props) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const defaultKind =
    prompts.linter !== undefined ? promptKinds.linter : promptKinds.agentsMd;

  return (
    <Popover>
      <Popover.Trigger render={<Button size="pill" variant="outline" />}>
        <IconTerminal data-icon="inline-start" />
        Copy prompt
      </Popover.Trigger>
      <Popover.Content
        align="start"
        className="w-80"
        ref={popoverRef}
        initialFocus={popoverRef}
      >
        <Column gap="md">
          <Popover.Header>
            <Popover.Title>Prompt</Popover.Title>
            <Popover.Description>
              Paste it into your agent to apply
            </Popover.Description>
          </Popover.Header>
          <Tabs defaultValue={defaultKind}>
            <Tabs.List className="w-full">
              {prompts.linter !== undefined && (
                <Tabs.Trigger value={promptKinds.linter}>
                  <IconChecklist data-icon="inline-start" />
                  Linter
                </Tabs.Trigger>
              )}
              <Tabs.Trigger value={promptKinds.agentsMd}>
                <IconFileText data-icon="inline-start" />
                AGENTS.md
              </Tabs.Trigger>
            </Tabs.List>
            {prompts.linter !== undefined && (
              <Tabs.Content value={promptKinds.linter}>
                <CopySnippet
                  title="Prompt"
                  text={prompts.linter}
                  source={copySources.articlePrompt}
                />
              </Tabs.Content>
            )}
            <Tabs.Content value={promptKinds.agentsMd}>
              <CopySnippet
                title="Prompt"
                text={prompts.agentsMd}
                source={copySources.articlePrompt}
              />
            </Tabs.Content>
          </Tabs>
        </Column>
      </Popover.Content>
    </Popover>
  );
}
