import { listSeparations } from '@/data/list.separations';
import type { TermExample } from '@/types/vocabulary.types';

export const listSeparationExample: TermExample = {
  linkLabel: '6 separations',
  shots: [
    {
      label: 'Hairline borders',
      separation: listSeparations.border,
    },
    {
      label: 'Spacing only',
      separation: listSeparations.spacing,
    },
    {
      label: 'Subtle fill',
      separation: listSeparations.fill,
    },
    {
      label: 'Dividers',
      separation: listSeparations.divider,
    },
    {
      label: 'Accent border',
      separation: listSeparations.accent,
    },
    {
      label: 'Unique waveform',
      separation: listSeparations.waveform,
    },
  ],
};
