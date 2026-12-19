import type { Term } from '@/types/vocabulary.types';

export const generationTerms: Term[] = [
  {
    name: 'Procedural generation vs authored content',
    meaning: 'Generate content with rules or design it by hand.',
  },
  {
    name: 'Noise / Perlin and simplex',
    meaning:
      'Use smooth noise to shape hills, clouds or patches of vegetation.',
  },
  {
    name: 'Heightmap',
    meaning: 'A grid stores one elevation per location.',
  },
  {
    name: 'Rooms and corridors',
    meaning: 'Connect distinct play spaces with passages that guide movement.',
  },
  {
    name: 'Tile adjacency / wave function collapse',
    meaning:
      'Choose tiles from allowed neighbours and propagate each constraint.',
  },
  {
    name: 'Generation constraints / solvability',
    meaning:
      'Check that generated levels are playable, with each key reachable before its lock.',
  },
  {
    id: 'nature-tree-growth-models-space-colonization-l-systems',
    name: 'Tree growth / L-systems vs space colonisation',
    meaning:
      'L-systems rewrite branching rules. Space colonisation grows towards scattered points.',
  },
];
