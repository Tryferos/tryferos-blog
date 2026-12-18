'use client';

import { CopyButton } from '@/components/shared/CopyButton';
import { CodeBlock } from '@/components/ui/CodeBlock';
import type { CopySource } from '@/types/analytics.types';

type Props = { title: string; text: string; source: CopySource };

export function CopySnippet({ title, text, source }: Props) {
  return (
    <CodeBlock variant="prose" size="sm">
      <CodeBlock.Header>
        <CodeBlock.Title>{title}</CodeBlock.Title>
        <CodeBlock.Actions>
          <CopyButton value={text} source={source} />
        </CodeBlock.Actions>
      </CodeBlock.Header>
      <CodeBlock.Content wrap className="max-h-40">
        {text}
      </CodeBlock.Content>
    </CodeBlock>
  );
}
