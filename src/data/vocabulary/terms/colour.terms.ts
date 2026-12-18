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
    meaning:
      'Try a saturated accent against quiet surfaces. The optional 60-30-10 rule gives 60% to a dominant colour, 30% to a secondary and 10% to an accent.',
  },
  {
    id: 'colour-contrast-ratio-wcag-aa',
    name: 'Text contrast ratio (WCAG AA)',
    related: { section: 'design', id: 'accessibility-non-text-contrast' },
    meaning:
      'Most text needs 4.5:1 against its background, or 3:1 for large text. Logos and inactive controls are among the exceptions.',
  },
  {
    id: 'colour-oklch-perceptual-uniformity',
    name: 'OKLCH',
    meaning:
      'An approximately perceptually uniform colour space. Adjust lightness, chroma or hue independently.',
  },
  {
    name: 'Dark mode elevation',
    meaning:
      'Lighter surface tones can make raised panels stand out in dark mode. Shadows can still add depth.',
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
      'Linear gradients blend along a line and radial ones spread from a centre. Mesh gradients blend colours around multiple points.',
  },
  {
    id: 'colour-overlays-scrims',
    name: 'Image overlays vs scrims',
    meaning:
      'An overlay can darken a photo behind a caption. A modal scrim dims the inactive screen behind a dialog.',
  },
  {
    name: 'Categorical, sequential and diverging palettes',
    meaning:
      'Use distinct hues for categories, an ordered ramp for amounts and two directions around a midpoint for gains and losses.',
  },
  {
    name: 'Light, dark and system themes',
    meaning:
      'Offer explicit light and dark choices plus a system option that follows the device through prefers-color-scheme.',
  },
  {
    name: 'State layers',
    meaning:
      'A translucent tint over a surface can signal hover or press while preserving the underlying colour.',
  },
];
