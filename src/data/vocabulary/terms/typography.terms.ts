import type { Term } from '@/types/vocabulary.types';

export const typographyTerms: Term[] = [
  {
    name: 'Serif, sans-serif and monospace',
    meaning:
      'Serifs add small finishing strokes. Sans-serif faces omit them. Monospace gives every character the same width, useful for code.',
  },
  {
    name: 'Type scale',
    meaning: 'A set of text sizes chosen individually or built from a ratio.',
  },
  {
    name: 'Line height / leading',
    meaning:
      'Line height sets the height of a line box. Leading traditionally means extra space between lines of type.',
  },
  {
    name: 'Tracking / letter-spacing',
    meaning: 'Even space added between all letters.',
  },
  { name: 'Kerning', meaning: 'Space between one specific pair of letters.' },
  {
    name: 'Measure / line length',
    meaning:
      'The width of a line of text. Try 45–75 characters for body text in Latin script, then check the font and language.',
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
      'Balance evens out heading lines. Pretty lets the browser improve awkward breaks in prose, including very short last lines.',
  },
  {
    name: 'Widows / orphans',
    meaning:
      'A widow is a paragraph’s last line stranded at the top of a page. An orphan is its first line left at the bottom.',
  },
  {
    name: 'Truncation / line clamp',
    meaning:
      'Use an ellipsis for one long title or clamp a summary to several lines. Let readers open the full text.',
  },
  {
    id: 'typography-overline-labels-small-caps',
    name: 'Overline / eyebrow vs small caps',
    meaning:
      'An eyebrow sits above a heading to introduce it. Small caps replace lowercase letters with smaller capital forms anywhere in the text.',
  },
];
