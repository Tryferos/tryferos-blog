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
  { name: 'Tinted neutrals', meaning: 'Greys with a hint of the brand hue.' },
  {
    id: 'colour-accent-colour-60-30-10',
    aliases: ['colour-saturation-discipline'],
    name: 'Accent colour',
    meaning: 'Try a saturated accent against quiet surfaces.',
  },
  {
    id: 'colour-contrast-ratio-wcag-aa',
    name: 'Text contrast ratio (WCAG AA)',
    related: { section: 'design', id: 'accessibility-non-text-contrast' },
    meaning:
      'Most text needs 4.5:1 against its background, or 3:1 for large text.',
  },
  {
    id: 'colour-oklch-perceptual-uniformity',
    name: 'OKLCH',
    meaning:
      'Describe a colour by its perceived lightness, colour intensity and hue.',
  },
  {
    name: 'Dark mode elevation',
    meaning:
      'Lighter surface tones can make raised panels stand out in dark mode.',
  },
  {
    name: 'Colour-blind safe palettes',
    related: {
      section: 'design',
      id: 'accessibility-colour-never-the-only-signal',
    },
    meaning: 'Colours that stay distinct for colour-blind viewers.',
  },
  {
    name: 'Gradients / mesh gradients',
    meaning:
      'Blend colours along a line, around a centre or across points in a mesh.',
  },
  {
    id: 'colour-overlays-scrims',
    name: 'Image overlays vs scrims',
    meaning:
      'An overlay covers an image. A scrim improves contrast for text or controls.',
  },
  {
    name: 'Categorical, sequential and diverging palettes',
    meaning:
      'Use distinct hues for groups, a gradient for amounts and two hues around a midpoint.',
  },
  {
    name: 'Light, dark and system themes',
    meaning:
      'Let people choose light or dark mode or follow their device setting.',
  },
  {
    name: 'State layers',
    meaning:
      'A translucent tint shows when someone hovers over or presses a control.',
  },
];
