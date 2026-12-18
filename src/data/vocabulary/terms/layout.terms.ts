import type { Term } from '@/types/vocabulary.types';

export const layoutTerms: Term[] = [
  {
    name: 'Grid systems',
    meaning: 'Columns and gutters that every element snaps to.',
  },
  {
    name: 'Padding, margin and gap',
    meaning:
      'Padding sits inside a box. Margin sits outside it. Gap separates siblings. Try 24px of padding inside each card and a 12px gap between cards.',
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
      'We group nearby objects by proximity, matching shapes by similarity and items inside one boundary by common region.',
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
    meaning:
      'A repeating beat of size and space. Vertical rhythm repeats the spacing between lines, paragraphs and headings.',
  },
  {
    name: 'Density',
    meaning:
      'How much fits on a screen. A compact table fits more rows than a comfortable one.',
  },
  {
    name: 'Content max-width',
    meaning: 'Capping width so text never runs edge to edge.',
  },
  {
    name: 'Gutters / margins',
    meaning:
      'Gutters separate columns. Margins leave room around the outside of the grid.',
  },
  {
    name: 'Bento grid',
    meaning: 'Tiles of mixed sizes packed into one tidy grid.',
  },
  {
    name: 'Wrapping and stacking',
    meaning:
      'Wrap chips onto a new row when space runs out. Stack form fields into one column on narrow screens.',
  },
  {
    name: 'Flexbox vs grid',
    meaning:
      'Flexbox arranges items along one axis at a time. Grid can align both rows and columns across a whole layout.',
  },
  {
    name: 'Auto layout',
    meaning:
      'A frame that arranges its children using direction, alignment, padding and gaps. It can resize as content changes.',
  },
  {
    name: 'Stack, row and cluster',
    meaning:
      'A stack runs vertically, a row runs horizontally and a cluster wraps related items such as tags onto more lines.',
  },
  {
    name: 'Hug, fill and fixed sizing',
    meaning:
      'Hug fits the contents, fill takes available room and fixed keeps a chosen size. Let a search field fill the row beside a snug button.',
  },
  {
    name: 'Overflow and scroll containers',
    meaning:
      'When content exceeds its box, let it extend, clip it or give the box its own scroll area.',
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
      'A sticky heading stops at an inset as its container scrolls and leaves with the section. A fixed toolbar usually stays against the viewport.',
  },
  {
    id: 'layout-f-pattern-z-pattern',
    name: 'Scanning patterns',
    meaning:
      'Readers may skim the first lines and left edge in an F-pattern, jump between headings or follow a simple Z-shaped composition.',
  },
  {
    name: 'Above the fold',
    meaning:
      'The part visible before scrolling. Its height changes with the window, device and zoom.',
  },
];
