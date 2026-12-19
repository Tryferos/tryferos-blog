import type { Term } from '@/types/vocabulary.types';

export const atmosphereTerms: Term[] = [
  {
    name: 'Skybox',
    meaning:
      'A distant backdrop that turns with the view but stays put as you move.',
  },
  {
    name: 'Physically based sky / atmospheric scattering',
    meaning: 'Simulating how air scatters sunlight to colour the sky.',
  },
  {
    name: 'Aerial perspective',
    meaning: 'Distant objects fading toward the sky colour through haze.',
  },
  {
    name: 'Distance fog / linear vs exponential',
    meaning:
      'Fog builds with distance at a steady rate or along an exponential curve.',
  },
  {
    name: 'Volumetric fog / froxels',
    meaning:
      'A 3D grid of cells called froxels stores fog density and lighting.',
  },
  {
    name: 'God rays / light shafts',
    meaning: 'Visible beams of light through gaps in fog or foliage.',
  },
  {
    name: 'Volumetric clouds',
    meaning: 'Clouds have volume, density and changing light within them.',
  },
  {
    name: 'Height fog',
    meaning:
      'Vary fog with height, like thick mist in a valley and clear air above.',
  },
  {
    name: 'Rain / rain streaks / splashes',
    meaning: 'Falling streaks and small splashes that sell rain.',
  },
  {
    id: 'atmosphere-foam-whitecaps',
    name: 'Foam and whitecaps',
    meaning:
      'Whitecaps form on breaking crests. Add separate foam where waves meet rocks or shorelines.',
  },
  {
    name: 'Underwater scattering / absorption',
    meaning: 'Water filters wavelengths and scatters light into haze.',
  },
  {
    name: 'Refraction',
    meaning: 'Light bending as it passes between air, water or glass.',
  },
  {
    name: 'FFT ocean',
    meaning:
      'Use a fast Fourier transform to turn a wave spectrum into an ocean surface.',
  },
];
