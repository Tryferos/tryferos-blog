import type { Term } from '@/types/vocabulary.types';

export const atmosphereTerms: Term[] = [
  {
    name: 'Physically based sky / atmospheric scattering',
    meaning: 'Simulating how air scatters sunlight to colour the sky.',
  },
  {
    name: 'Aerial perspective',
    meaning: 'Distant objects fading toward the sky colour through haze.',
  },
  {
    name: 'Volumetric fog / froxels',
    meaning: 'Fog stored in a 3D grid aligned with the view frustum.',
  },
  {
    name: 'God rays / light shafts',
    meaning: 'Visible beams of light through gaps in fog or foliage.',
  },
  {
    name: 'Volumetric clouds',
    meaning: 'Clouds rendered as 3D density lit by marching rays through them.',
  },
  {
    name: 'Participating media',
    meaning:
      'Smoke, fog or dust that absorbs and scatters light along its path.',
  },
  {
    name: 'Height fog',
    meaning: 'Fog that thickens toward the ground.',
  },
  {
    name: 'Rain / rain streaks / splashes',
    meaning: 'Falling streaks and small splashes that sell rain.',
  },
  {
    name: 'FFT ocean',
    meaning:
      'Ocean waves built from a frequency spectrum using a fast Fourier transform.',
  },
  {
    name: 'Foam / whitecaps',
    meaning: 'White foam on wave crests and around obstacles.',
  },
  {
    name: 'Shoreline wetness',
    meaning: 'Darkened sand where waves have just washed up.',
  },
  {
    name: 'Underwater scattering / absorption',
    meaning: 'Water absorbing red first and scattering light into a blue haze.',
  },
  {
    name: 'Refraction',
    meaning: 'Light bending as it passes between air, water or glass.',
  },
];
