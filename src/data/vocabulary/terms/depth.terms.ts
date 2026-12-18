import type { Term } from '@/types/vocabulary.types';

export const depthTerms: Term[] = [
  {
    id: 'layout-layering-z-index-scale',
    name: 'Layering / z-index scale',
    meaning: 'Named levels for what sits on top of what.',
  },
  {
    name: 'Stacking context',
    meaning:
      'A group of layers that stacks as one unit. A menu can stay behind a neighbouring panel even with a huge local z-index.',
  },
  {
    name: 'Elevation scale',
    meaning:
      'A set of perceived heights for surfaces, expressed through shadows, surface tones or both.',
  },
  {
    name: 'Layered shadows',
    meaning: 'Several soft shadows stacked for a natural look.',
  },
  {
    name: 'Inset highlights',
    meaning:
      'A bright inner edge that catches the light. Vary its width and position with the material and light source.',
  },
  {
    name: 'Border vs shadow separation',
    meaning: 'Divide surfaces with a line, or lift them with shadow.',
  },
  {
    name: 'Hairline borders',
    meaning:
      'A fine stroke for subtle separation. Keep essential outlines strong enough to identify the control.',
  },
  {
    name: 'Corner radius scale',
    meaning: 'A small set of radii used everywhere.',
  },
  {
    name: 'Concentric radii',
    meaning:
      'For nested circular corners with an even inset, subtract the inset from the outer radius. Stop at zero.',
  },
  {
    id: 'depth-corner-smoothing-squircles',
    name: 'Corner smoothing vs squircles',
    meaning:
      'Smoothing eases the transition from a straight edge into a curve. A squircle is a specific shape between a square and a circle.',
  },
  {
    id: 'depth-background-blur-glass',
    name: 'Background blur / backdrop blur',
    related: { section: 'design', id: 'ui-styles-glassmorphism' },
    meaning:
      'A frosted panel softens the scene behind it. Use an opaque fallback when transparency hurts readability.',
  },
  {
    name: 'Noise / grain',
    meaning: 'A faint speckle texture over flat colour.',
  },
  {
    name: 'Dividers vs spacing',
    meaning: 'Separate list items with lines, or just with gaps.',
  },
];
