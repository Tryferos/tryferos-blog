import type { Term } from '@/types/vocabulary.types';

export const natureTerms: Term[] = [
  {
    name: 'Foliage translucency',
    meaning: 'Leaves glowing when lit from behind.',
  },
  {
    name: 'Wind animation (trunk, branch, leaf)',
    meaning:
      'Layered wind motion: slow trunk sway, branch bounce and leaf flutter.',
  },
  {
    name: 'Grass blades',
    meaning: 'Dense grass drawn as many individual blades.',
  },
  {
    name: 'Procedural scattering',
    meaning: 'Placing rocks, plants and props by rules instead of by hand.',
  },
  {
    name: 'Biome / ecotope rules',
    meaning:
      'Rules for which plants grow where, from slope, height and moisture.',
  },
  {
    name: 'Tree growth models (space colonization, L-systems)',
    meaning: 'Generating branching trees by rules or by growing toward points.',
  },
  {
    name: 'Leaf litter',
    meaning: 'Fallen leaves and debris covering the ground.',
  },
  {
    name: 'Terrain blending (objects into ground)',
    meaning:
      'Blending the base of rocks and props into the terrain so they don’t look pasted on.',
  },
  {
    name: 'Erosion / hydrology',
    meaning: 'Simulating water and sediment to carve believable terrain.',
  },
];
