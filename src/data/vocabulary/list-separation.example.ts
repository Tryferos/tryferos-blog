import { listSeparations } from '@/data/list.separations';
import type { TermExample } from '@/types/vocabulary.types';

export const listSeparationExample: TermExample = {
  linkLabel: '4 separations',
  shots: [
    {
      label: 'Hairline borders · 4px gap',
      separation: listSeparations.border,
    },
    {
      label: 'Spacing only · No gap',
      separation: listSeparations.spacing,
    },
    {
      label: 'Subtle fill · 4px gap',
      separation: listSeparations.fill,
    },
    {
      label: 'Dividers · 4px gap',
      separation: listSeparations.divider,
    },
  ],
};
