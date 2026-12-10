import type { Term } from '../../types/vocabulary.types';

export const colourTerms: Term[] = [
  {
    name: 'Semantic colour tokens',
    meaning: 'Colours named by job, not by hue.',
    prompt: 'Use semantic tokens: bg, fg, muted, primary, danger.',
  },
  {
    name: 'Neutral ramp',
    meaning: 'Greys from near white to near black in even steps.',
    prompt: 'Build a 10-step neutral ramp, 50 to 950.',
  },
  {
    name: 'Tinted neutrals',
    meaning: 'Greys with a hint of the brand hue.',
    prompt: 'Tint the greys slightly toward the brand blue.',
  },
  {
    name: 'Accent colour / 60-30-10',
    meaning: '60% dominant, 30% secondary, 10% accent.',
    prompt: 'Follow 60-30-10: white base, ink secondary, yellow accent.',
  },
  {
    name: 'Contrast ratio (WCAG AA)',
    meaning: 'Text needs 4.5:1 against its background (3:1 large).',
    prompt: 'All text must pass WCAG AA contrast, 4.5:1.',
  },
  {
    name: 'OKLCH / perceptual uniformity',
    meaning: 'A colour space where equal steps look equal.',
    prompt: 'Define colours in OKLCH so lightness is consistent.',
  },
  {
    name: 'Dark mode elevation',
    meaning: 'In dark mode, higher surfaces are lighter, not shadowed.',
    prompt: 'In dark mode, raise surfaces by lightening them.',
  },
  {
    name: 'Colour-blind safe palettes',
    meaning: 'Colours that stay distinct for colour-blind viewers.',
    prompt: 'Use a colour-blind safe palette: blue/orange, not red/green.',
  },
  {
    name: 'Gradients / mesh gradients',
    meaning: 'Smooth colour blends, from two stops to soft mesh.',
    prompt: 'Use a soft mesh gradient behind the hero.',
  },
  {
    name: 'Overlays / scrims',
    meaning: 'A dark or light layer that keeps text readable on images.',
    prompt: 'Add a bottom gradient scrim so the caption is readable.',
  },
  {
    name: 'Saturation discipline',
    meaning: 'Mostly calm colours; saturated colour only where it matters.',
    prompt: 'Keep the UI muted; reserve saturated colour for the CTA.',
  },
];
