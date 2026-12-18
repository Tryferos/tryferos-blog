import type { Term } from '@/types/vocabulary.types';

export const natureTerms: Term[] = [
  {
    id: 'fun-ambient-life',
    name: 'Ambient life',
    meaning:
      'Background creatures and characters make a world feel inhabited even when they have no role in combat.',
  },
  {
    id: 'fun-daily-rhythm-day-night-routines',
    name: 'Day-night cycle and NPC routines',
    meaning:
      'A world clock changes the light. Character schedules can follow it, like shopkeepers closing at dusk.',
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
      'Use individual blades near the camera, clusters on textured planes farther away and ground colour in the distance.',
  },
  {
    aliases: ['nature-leaf-litter'],
    name: 'Procedural scattering',
    meaning:
      'Place plants, rocks and leaf litter by rules for density, clustering and spacing. Exclude paths and clearings.',
  },
  {
    id: 'nature-biome-ecotope-rules',
    name: 'Biome placement rules / ecotopes',
    meaning:
      'Use slope, moisture and elevation to decide where species thrive, like reeds along low wet banks.',
  },
  {
    name: 'Terrain blending (objects into ground)',
    meaning:
      'Soften the seam between a prop and the ground by matching colour, material or small surrounding details.',
  },
  {
    id: 'nature-erosion-hydrology',
    name: 'Erosion vs hydrology',
    meaning:
      'Model how water drains across terrain. Erosion moves sediment and carves channels where water flows.',
  },
];
