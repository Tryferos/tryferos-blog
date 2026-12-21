import { listSeparations } from '@/data/list.separations';
import type { TermExample } from '@/types/vocabulary.types';

export const listSeparationExample: TermExample = {
  linkLabel: '4 separations',
  shots: [
    {
      label: 'Hairline borders · 8px gap',
      separation: listSeparations.border,
      description:
        'Each song sits in its own outlined box. Clear edges, but the strokes add visual noise.',
    },
    {
      label: 'Spacing only · No gap',
      separation: listSeparations.spacing,
      description:
        'No border, fill or gap. Each song’s own padding is the only space between them, so the list feels open and calm.',
    },
    {
      label: 'Subtle fill · 8px gap',
      separation: listSeparations.fill,
      description:
        'A faint background marks each song as a surface without drawing a line around it.',
    },
    {
      label: 'Dividers · 8px gap',
      separation: listSeparations.divider,
      description:
        'A thin line between songs separates them while the list still reads as one block.',
    },
  ],
};
