import type { Term } from '@/types/vocabulary.types';

export const layoutTerms: Term[] = [
  {
    name: 'Grid systems',
    meaning: 'Columns and gutters that every element snaps to.',
  },
  {
    name: '8pt spacing scale',
    meaning: 'All gaps are multiples of 8 (4 for tight spots).',
  },
  {
    name: 'Whitespace / negative space',
    meaning: 'Empty room that lets the important thing breathe.',
  },
  {
    name: 'Proximity / grouping',
    meaning: 'Things close together read as related.',
  },
  {
    name: 'Alignment',
    meaning: 'Shared edges make a layout feel intentional.',
  },
  {
    name: 'Optical alignment',
    meaning: 'Nudge shapes so they look centred, not just measure centred.',
  },
  {
    name: 'Visual rhythm',
    meaning: 'A repeating beat of size and space.',
  },
  {
    name: 'Density',
    meaning: 'How much fits per screen; compact vs comfortable.',
  },
  {
    name: 'Content max-width',
    meaning: 'Capping width so text never runs edge to edge.',
  },
  {
    name: 'Gutters / margins',
    meaning: 'Space between columns, and between content and edge.',
  },
  {
    name: 'Bento grid',
    meaning: 'Tiles of mixed sizes packed into one tidy grid.',
  },
  {
    name: 'Sticky elements',
    meaning: 'Stays pinned while the rest scrolls under it.',
  },
  {
    name: 'Layering / z-index scale',
    meaning: 'Named levels for what sits on top of what.',
  },
  {
    name: 'F-pattern / Z-pattern',
    meaning: 'How eyes scan a page: along the top, then down.',
  },
  {
    name: 'Above the fold',
    meaning: 'What shows before any scrolling.',
  },
];
