import type { Term } from '@/types/vocabulary.types';

export const natureTerms: Term[] = [
  {
    id: 'fun-ambient-life',
    name: 'Ambient life',
    meaning: 'Background characters and animals make the world feel inhabited.',
  },
  {
    id: 'fun-daily-rhythm-day-night-routines',
    name: 'Day-night cycle and NPC routines',
    meaning: 'Change the light and character routines as time passes.',
  },
  {
    name: 'Foliage translucency',
    meaning: 'Backlight passes through thin leaves and makes them glow.',
  },
  {
    id: 'nature-wind-animation-trunk-branch-leaf',
    name: 'Wind animation',
    meaning:
      'Layer slow trunk sway, smaller branch motion and rapid leaf flutter.',
  },
  {
    aliases: ['nature-grass-blades'],
    name: 'Grass blades, tufts and cards',
    meaning:
      'Use individual blades up close and textured planes for distant grass.',
  },
  {
    aliases: ['nature-leaf-litter'],
    name: 'Procedural scattering',
    meaning:
      'Place plants, rocks and leaf litter by rules for density, clustering and spacing.',
  },
  {
    id: 'nature-biome-ecotope-rules',
    name: 'Biome placement rules / ecotopes',
    meaning:
      'Place species by slope, moisture and height, like reeds on wet banks.',
  },
  {
    name: 'Terrain blending (objects into ground)',
    meaning:
      'Match colour and texture where an object meets the ground to hide seams.',
  },
  {
    id: 'nature-erosion-hydrology',
    name: 'Erosion vs hydrology',
    meaning:
      'Hydrology models water flow. Erosion models how it wears away terrain.',
  },
];
