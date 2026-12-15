'use client';

import { CopyButton } from '@/components/shared/CopyButton';
import { CodeBlock } from '@/components/ui/CodeBlock';

type Props = { title: string; text: string };

export function CopySnippet({ title, text }: Props) {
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
