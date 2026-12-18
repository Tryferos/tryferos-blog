'use client';

import type { ReactNode } from 'react';

import { CopyButton } from '@/components/shared/CopyButton';
import { CodeBlock as CodeBlockFrame } from '@/components/ui/CodeBlock';
import { copySources } from '@/data/analytics.events';

type Props = { code: string; lines: ReactNode[] };

export function CodeBlock({ code, lines }: Props) {
  return (
    <CodeBlockFrame variant="prose" className="my-6">
      <CodeBlockFrame.Actions>
        <CopyButton value={code} source={copySources.articleCode} />
      </CodeBlockFrame.Actions>
      <CodeBlockFrame.Content>
        {Array.from(lines.entries(), ([lineNumber, line]) => (
          <CodeBlockFrame.Line key={lineNumber}>{line}</CodeBlockFrame.Line>
        ))}
      </CodeBlockFrame.Content>
    </CodeBlockFrame>
  );
}
