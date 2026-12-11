import type { Term } from '@/types/vocabulary.types';

export const colourTerms: Term[] = [
  {
    name: 'Semantic colour tokens',
    meaning: 'Colours named by job, not by hue.',
  },
  {
    name: 'Neutral ramp',
    meaning: 'Greys from near white to near black in even steps.',
  },
  {
    name: 'Tinted neutrals',
    meaning: 'Greys with a hint of the brand hue.',
  },
  {
    name: 'Accent colour / 60-30-10',
    meaning: '60% dominant, 30% secondary, 10% accent.',
  },
  {
    name: 'Contrast ratio (WCAG AA)',
    meaning: 'Text needs 4.5:1 against its background (3:1 large).',
  },
  {
    name: 'OKLCH / perceptual uniformity',
    meaning: 'A colour space where equal steps look equal.',
  },
  {
    name: 'Dark mode elevation',
    meaning: 'In dark mode, higher surfaces are lighter, not shadowed.',
  },
  {
    name: 'Colour-blind safe palettes',
    meaning: 'Colours that stay distinct for colour-blind viewers.',
  },
  {
    name: 'Gradients / mesh gradients',
    meaning: 'Smooth colour blends, from two stops to soft mesh.',
  },
  {
    name: 'Overlays / scrims',
    meaning: 'A dark or light layer that keeps text readable on images.',
  },
  {
    name: 'Saturation discipline',
    meaning: 'Mostly calm colours; saturated colour only where it matters.',
  },
];
