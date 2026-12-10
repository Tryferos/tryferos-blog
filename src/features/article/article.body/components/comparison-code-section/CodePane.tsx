'use client';

import { CodeBlock } from '@/components/ui/CodeBlock';

import type { ChangedLine } from '../../types/changed-line.types';

const notFocusable = -1;

type Props = { lines: ChangedLine[] };

export function CodePane({ lines }: Props) {
  return (
    <div className="text-sm">
      <CodeBlock.Content wrap tabIndex={notFocusable} flush>
        {Array.from(lines.entries(), ([lineNumber, line]) => (
          <CodeBlock.Line key={lineNumber} variant={line.variant}>
            {line.content}
          </CodeBlock.Line>
        ))}
      </CodeBlock.Content>
    </div>
  );
}
