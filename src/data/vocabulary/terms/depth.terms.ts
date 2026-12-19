import type { Term } from '@/types/vocabulary.types';

export const depthTerms: Term[] = [
  {
    id: 'layout-layering-z-index-scale',
    name: 'Layering / z-index scale',
    meaning: 'Named levels for what sits on top of what.',
  },
  {
    name: 'Stacking context',
    meaning: 'A group of layers that stacks as one unit.',
  },
  {
    name: 'Elevation scale',
    meaning: 'A set of surface heights shown through shadows or colour.',
  },
  {
    name: 'Layered shadows',
    meaning: 'Several soft shadows stacked for a natural look.',
  },
  {
    name: 'Inset highlights',
    meaning: 'A bright inner edge that catches the light.',
  },
  {
    name: 'Border vs shadow separation',
    meaning: 'Divide surfaces with a line, or lift them with shadow.',
  },
  {
    name: 'Hairline borders',
    meaning: 'A fine stroke for subtle separation.',
  },
  {
    name: 'Corner radius scale',
    meaning: 'A small set of radii used everywhere.',
  },
  {
    name: 'Concentric radii',
    meaning:
      'Subtract the inset from the outer radius, with a minimum of zero.',
  },
  {
    id: 'depth-corner-smoothing-squircles',
    name: 'Corner smoothing vs squircles',
    meaning:
      'Smoothing softens the transition into a corner. A squircle blends a square and circle.',
  },
  {
    id: 'depth-background-blur-glass',
    name: 'Background blur / backdrop blur',
    related: { section: 'design', id: 'ui-styles-glassmorphism' },
    meaning: 'A frosted panel softens the scene behind it.',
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
