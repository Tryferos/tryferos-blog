import type { Term } from '@/types/vocabulary.types';

export const polishTerms: Term[] = [
  {
    id: 'polish-layout-shift-cls',
    name: 'Cumulative Layout Shift (CLS)',
    meaning: 'CLS measures how much visible content shifts unexpectedly.',
  },
  {
    aliases: ['ux-principles-doherty-threshold'],
    name: 'Perceived performance',
    meaning:
      'Give immediate press feedback, then show progress for longer jobs.',
  },
  {
    name: 'Dark mode parity',
    meaning: 'Dark mode gets the same care as light.',
  },
  {
    name: 'Squint test',
    meaning: 'Squint at the screen to see which element stands out first.',
  },
  {
    name: 'Reference matching',
    meaning:
      'Compare a build with its reference at the same viewport and zoom.',
  },
];
