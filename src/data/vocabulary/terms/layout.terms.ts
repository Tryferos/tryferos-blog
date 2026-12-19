import type { Term } from '@/types/vocabulary.types';

export const layoutTerms: Term[] = [
  {
    name: 'Grid systems',
    meaning: 'Columns and gutters that every element snaps to.',
  },
  {
    name: 'Padding, margin and gap',
    meaning:
      'Padding adds space inside a box, margin outside and gap between items.',
  },
  {
    id: 'layout-8pt-spacing-scale',
    name: 'Spacing scale',
    meaning:
      'A small set of reusable distances. An 8pt scale might use 4 for tight gaps, then 8, 16 and 24.',
  },
  {
    name: 'Whitespace / negative space',
    related: { section: 'design', id: 'layout-padding-margin-and-gap' },
    meaning:
      'Empty room that draws attention to a subject. Adjust padding inside a card or the gap around it.',
  },
  {
    id: 'layout-proximity-grouping',
    aliases: ['ux-principles-gestalt-principles'],
    name: 'Gestalt principles / proximity',
    meaning:
      'Items look related when close together, similar in shape or enclosed together.',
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
    aliases: ['typography-vertical-rhythm'],
    name: 'Visual rhythm',
    meaning: 'A repeating beat of size and space.',
  },
  {
    name: 'Density',
    meaning: 'How much content fits on a screen at once.',
  },
  {
    name: 'Content max-width',
    meaning: 'Capping width so text never runs edge to edge.',
  },
  {
    name: 'Gutters / margins',
    meaning: 'Gutters separate columns. Margins frame the grid.',
  },
  {
    name: 'Bento grid',
    meaning: 'Tiles of mixed sizes packed into one tidy grid.',
  },
  {
    name: 'Wrapping and stacking',
    meaning:
      'Wrap items onto new lines or stack them vertically as space runs out.',
  },
  {
    name: 'Flexbox vs grid',
    meaning:
      'Flexbox arranges one row or column at a time. Grid aligns both axes.',
  },
  {
    name: 'Auto layout',
    meaning:
      'A frame that arranges its children using direction, alignment, padding and gaps.',
  },
  {
    name: 'Stack, row and cluster',
    meaning:
      'A stack runs down, a row runs across and a cluster wraps onto new lines.',
  },
  {
    name: 'Hug, fill and fixed sizing',
    meaning: 'Size to content, take the available space or keep a set size.',
  },
  {
    name: 'Overflow and scroll containers',
    meaning:
      'Let excess content spill out, clip it or allow scrolling inside the box.',
  },
  {
    name: 'Scroll snap',
    meaning:
      'Set resting points so scrolling settles on a card or section. Leave room to reach every item.',
  },
  {
    id: 'layout-sticky-elements',
    name: 'Sticky vs fixed positioning',
    meaning:
      'Sticky stays within its section. Fixed stays in place as the page scrolls.',
  },
  {
    id: 'layout-f-pattern-z-pattern',
    name: 'Scanning patterns',
    meaning: 'Readers may skim in an F or Z shape or jump between headings.',
  },
  {
    name: 'Above the fold',
    meaning:
      'The part visible before scrolling. Its height changes with the window, device and zoom.',
  },
];
