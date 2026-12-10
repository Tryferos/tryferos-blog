import type { Term } from '../../types/vocabulary.types';

export const typographyTerms: Term[] = [
  {
    name: 'Type scale',
    meaning: 'A fixed set of sizes in a steady ratio.',
    prompt: 'Use a 1.25 type scale: 12, 14, 16, 20, 25, 31, 39.',
  },
  {
    name: 'Line height / leading',
    meaning: 'Vertical space between lines of text.',
    prompt: 'Set body text at 1.55 line height, headings at 1.1.',
  },
  {
    name: 'Tracking / letter-spacing',
    meaning: 'Even space added between all letters.',
    prompt: 'Tighten display headings to -0.02em; loosen tiny labels.',
  },
  {
    name: 'Kerning',
    meaning: 'Space between one specific pair of letters.',
    prompt: 'Check kerning on the logo wordmark, e.g. AV, To.',
  },
  {
    name: 'Measure / line length',
    meaning: 'Characters per line; 45–75 reads best.',
    prompt: 'Keep paragraphs around 65 characters per line.',
  },
  {
    name: 'Font pairing',
    meaning: 'A display face and a text face that suit each other.',
    prompt: 'Pair a serif display face with a neutral sans for body.',
  },
  {
    name: 'Weight contrast',
    meaning: 'Heavy next to light to signal importance.',
    prompt: 'Use weight, not only size: 800 headings, 400 body.',
  },
  {
    name: 'Tabular numerals',
    meaning: 'Digits of equal width so columns line up.',
    prompt: 'Use tabular-nums for prices and table columns.',
  },
  {
    name: 'Optical sizing',
    meaning: 'Letterforms tuned for the size they are shown at.',
    prompt: 'Enable optical sizing so captions stay sturdy.',
  },
  {
    name: 'Variable fonts',
    meaning: 'One file, any weight or width along an axis.',
    prompt: 'Use a variable font and animate weight on hover.',
  },
  {
    name: 'Text wrap balance / pretty',
    meaning: 'Even line lengths in headings, no lone words.',
    prompt: 'Use text-wrap: balance on headings, pretty on body.',
  },
  {
    name: 'Widows / orphans',
    meaning: 'A lone word stranded on a line or a page.',
    prompt: 'Avoid widows: no single word on the last line.',
  },
  {
    name: 'Truncation / line clamp',
    meaning: 'Cutting long text with an ellipsis after N lines.',
    prompt: 'Clamp card descriptions to 2 lines with an ellipsis.',
  },
  {
    name: 'Overline labels / small caps',
    meaning: 'Small text above a heading that names its section.',
    prompt: 'Add a small-caps overline above each section heading.',
  },
  {
    name: 'Vertical rhythm',
    meaning: 'Everything sits on a shared baseline grid.',
    prompt: 'Snap text and spacing to a 4px baseline grid.',
  },
];
