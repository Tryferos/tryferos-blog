import { IconFileCode } from '@tabler/icons-react';

import { changedLines, linesWithout } from '../../lib/changed-lines';

import { CodePane } from './CodePane';
import { VersionSwitch } from './VersionSwitch';

type Props = {
  file: string;
  language: string;
  before: string;
  after: string;
};

export async function ComparisonCodeSection({
  file,
  language,
  before,
  after,
}: Props) {
  const lines = await changedLines(before, after, language);

  return (
    <figure className="my-6 overflow-hidden rounded-xl border bg-card">
      <VersionSwitch
        caption={
          <>
            <IconFileCode aria-hidden className="size-4" />
            <span className="font-mono text-foreground">{file}</span>
          </>
        }
        panes={{
          before: <CodePane lines={linesWithout(lines, 'added')} />,
          changes: <CodePane lines={lines} />,
          after: <CodePane lines={linesWithout(lines, 'removed')} />,
        }}
      />
    </figure>
  );
}
