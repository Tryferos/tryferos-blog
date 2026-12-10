import type { Term } from '../../types/vocabulary.types';

export const layoutTerms: Term[] = [
  {
    name: 'Grid systems',
    meaning: 'Columns and gutters that every element snaps to.',
    prompt: 'Lay it out on a 12-column grid with 24px gutters.',
  },
  {
    name: '8pt spacing scale',
    meaning: 'All gaps are multiples of 8 (4 for tight spots).',
    prompt: 'Use an 8pt spacing scale: 4, 8, 16, 24, 32, 48.',
  },
  {
    name: 'Whitespace / negative space',
    meaning: 'Empty room that lets the important thing breathe.',
    prompt: 'Give the hero generous whitespace; let the headline stand alone.',
  },
  {
    name: 'Proximity / grouping',
    meaning: 'Things close together read as related.',
    prompt: 'Group related fields tightly, separate groups with more space.',
  },
  {
    name: 'Alignment',
    meaning: 'Shared edges make a layout feel intentional.',
    prompt: 'Align everything to one left edge; no centred body text.',
  },
  {
    name: 'Optical alignment',
    meaning: 'Nudge shapes so they look centred, not just measure centred.',
    prompt: 'Optically centre the play icon; shift it right a hair.',
  },
  {
    name: 'Visual rhythm',
    meaning: 'A repeating beat of size and space.',
    prompt: 'Keep a steady rhythm: same card height, same gap.',
  },
  {
    name: 'Density',
    meaning: 'How much fits per screen; compact vs comfortable.',
    prompt: 'Make the table compact: 32px rows, 13px text.',
  },
  {
    name: 'Content max-width',
    meaning: 'Capping width so text never runs edge to edge.',
    prompt: 'Cap the content at 720px and centre it.',
  },
  {
    name: 'Gutters / margins',
    meaning: 'Space between columns, and between content and edge.',
    prompt: 'Use 16px side margins on mobile, 24px gutters on desktop.',
  },
  {
    name: 'Bento grid',
    meaning: 'Tiles of mixed sizes packed into one tidy grid.',
    prompt: 'Show features as a bento grid: one large tile, four small.',
  },
  {
    name: 'Sticky elements',
    meaning: 'Stays pinned while the rest scrolls under it.',
    prompt: 'Make the header sticky with a blurred background.',
  },
  {
    name: 'Layering / z-index scale',
    meaning: 'Named levels for what sits on top of what.',
    prompt: 'Use a z-index scale: base, dropdown, sticky, modal, toast.',
  },
  {
    name: 'F-pattern / Z-pattern',
    meaning: 'How eyes scan a page: along the top, then down.',
    prompt: 'Put the key action where the Z-pattern ends, bottom right.',
  },
  {
    name: 'Above the fold',
    meaning: 'What shows before any scrolling.',
    prompt: 'Keep the headline, value and main button above the fold.',
  },
];
