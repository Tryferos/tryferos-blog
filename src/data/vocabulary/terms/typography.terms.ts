import type { Term } from '@/types/vocabulary.types';

export const typographyTerms: Term[] = [
  {
    name: 'Serif, sans-serif and monospace',
    meaning:
      'Serifs add small strokes to letters. Sans omits them. Monospace fixes character width.',
  },
  {
    name: 'Type scale',
    meaning: 'A set of text sizes chosen individually or built from a ratio.',
  },
  {
    name: 'Line height / leading',
    meaning: 'Line height sets the height of a line box.',
  },
  {
    name: 'Tracking / letter-spacing',
    meaning: 'Even space added between all letters.',
  },
  { name: 'Kerning', meaning: 'Space between one specific pair of letters.' },
  {
    name: 'Measure / line length',
    meaning: 'The width of a line of text.',
  },
  {
    name: 'Font pairing',
    meaning: 'A display face and a text face that suit each other.',
  },
  {
    name: 'Weight contrast',
    meaning: 'Heavy next to light to signal importance.',
  },
  {
    name: 'Tabular numerals',
    meaning: 'Digits of equal width so columns line up.',
  },
  {
    name: 'Optical sizing',
    meaning: 'Letterforms tuned for the size they are shown at.',
  },
  {
    name: 'Variable fonts',
    meaning:
      'One font file with adjustable axes such as weight or width. Each font defines its own ranges.',
  },
  {
    id: 'typography-text-wrap-balance-pretty',
    name: 'Balanced vs pretty wrapping',
    meaning:
      'Balance evens out line lengths. Pretty wrapping avoids awkward breaks.',
  },
  {
    name: 'Widows / orphans',
    meaning:
      'A widow leaves the last line atop a page. An orphan leaves the first at the bottom.',
  },
  {
    name: 'Truncation / line clamp',
    meaning:
      'Truncation cuts text short. A line clamp limits the number of visible lines.',
  },
  {
    id: 'typography-overline-labels-small-caps',
    name: 'Overline / eyebrow vs small caps',
    meaning:
      'An eyebrow labels a heading. Small caps are capitals sized like lowercase letters.',
  },
];
