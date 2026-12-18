import type { CSSProperties } from 'react';

import { Column } from '@/components/shared/Column';
import { CopyButton } from '@/components/shared/CopyButton';
import type { DashboardShadows } from '@/types/vocabulary.types';

import { ExamplyDashboard } from './ExamplyDashboard';

type Props = { shadows: DashboardShadows; description: string };

export function ShadowExample({ shadows, description }: Props) {
  const shadowStyle: CSSProperties & DashboardShadows = { ...shadows };
  const css = Object.entries(shadows)
    .map(([property, value]) => `${property}: ${value};`)
    .join('\n');
  return (
    <Column gap="md">
      <div inert style={shadowStyle}>
        <ExamplyDashboard />
      </div>
      <p className="text-sm leading-relaxed text-prose">
        <span className="sr-only">Examply analytics dashboard. </span>
        {description}
      </p>
      <div>
        <CopyButton value={css}>Copy CSS</CopyButton>
      </div>
    </Column>
  );
}
