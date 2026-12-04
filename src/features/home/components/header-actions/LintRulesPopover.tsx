'use client';

import { IconChecklist, IconSparkles, IconTerminal } from '@tabler/icons-react';
import { useRef } from 'react';

import { LinterLinks } from './LinterLinks';
import { Row } from '@/components/shared/Row';
import { CopyButton } from '@/components/shared/CopyButton';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Popover } from '@/components/ui/Popover';
import { Tabs } from '@/components/ui/Tabs';
import {
  linterInstallCommand,
  linterInstallPrompt,
  linterPackage,
} from '../../data/linter.install';
import { Column } from '@/components/shared/Column';

const viewportMargin = 16;
const overflowBeforeFlippingUp = 160;
const collisionPadding = {
  top: viewportMargin,
  right: viewportMargin,
  bottom: -overflowBeforeFlippingUp,
  left: viewportMargin,
};
const installMethods = { manual: 'manual', agent: 'agent' } as const;

export function LintRulesPopover() {
  const popoverRef = useRef<HTMLDivElement>(null);

  return (
    <Popover>
      <Popover.Trigger render={<Button size="pill" variant="outline" />}>
        <IconChecklist data-icon="inline-start" />
        Get lint rules
      </Popover.Trigger>
      <Popover.Content
        align="start"
        collisionPadding={collisionPadding}
        className="w-80"
        ref={popoverRef}
        initialFocus={popoverRef}
      >
        <Column gap={'md'}>
          <Popover.Header>
            <Row className="items-center justify-between">
              <Popover.Title>{linterPackage}</Popover.Title>
              <LinterLinks />
            </Row>
            <Popover.Description>
              Guardrails your agents to write code like you
            </Popover.Description>
          </Popover.Header>
          <Tabs defaultValue={installMethods.manual}>
            <Tabs.List className="w-full">
              <Tabs.Trigger value={installMethods.manual}>
                <IconTerminal data-icon="inline-start" />
                Manual
              </Tabs.Trigger>
              <Tabs.Trigger value={installMethods.agent}>
                <IconSparkles data-icon="inline-start" />
                Agent
              </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value={installMethods.manual}>
              <InstallSnippet title="Terminal" text={linterInstallCommand} />
            </Tabs.Content>
            <Tabs.Content value={installMethods.agent}>
              <InstallSnippet title="Prompt" text={linterInstallPrompt} />
            </Tabs.Content>
          </Tabs>
        </Column>
      </Popover.Content>
    </Popover>
  );
}

type InstallSnippetProps = { title: string; text: string };

function InstallSnippet({ title, text }: InstallSnippetProps) {
  return (
    <CodeBlock variant="prose" size="sm">
      <CodeBlock.Header>
        <CodeBlock.Title>{title}</CodeBlock.Title>
        <CodeBlock.Actions>
          <CopyButton value={text} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content wrap className="max-h-40">
        {text}
      </CodeBlock.Content>
    </CodeBlock>
  );
}
