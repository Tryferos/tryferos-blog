import type { Term } from '@/types/vocabulary.types';

export const generationTerms: Term[] = [
  {
    name: 'Procedural generation vs authored content',
    meaning:
      'Build content from rules, handcraft it, or combine both. A generator can connect rooms designed by hand.',
  },
  {
    name: 'Noise / Perlin and simplex',
    meaning:
      'Sample smoothly varying pseudo-random values to form hills, clouds or patches of vegetation. Combine scales for broad and fine variation.',
  },
  {
    name: 'Heightmap',
    meaning:
      'A grid stores one elevation per location. Use it for terrain and add separate geometry for overhangs.',
  },
  {
    name: 'Rooms and corridors',
    meaning:
      'Place rooms and connect their exits. Vary corridor length and branching to control how often players make route choices.',
  },
  {
    name: 'Tile adjacency / wave function collapse',
    meaning:
      'Choose tiles from allowed neighbours and propagate each constraint. If no choice remains, backtrack or restart.',
  },
  {
    name: 'Generation constraints / solvability',
    meaning:
      'Validate that spawn points are safe and that every required key is reachable before its lock. Reject broken layouts and record their seeds.',
  },
  {
    id: 'nature-tree-growth-models-space-colonization-l-systems',
    name: 'Tree growth / L-systems vs space colonisation',
    meaning:
      'L-systems rewrite symbols into branching patterns. Space colonisation grows branches towards attraction points.',
  },
];
