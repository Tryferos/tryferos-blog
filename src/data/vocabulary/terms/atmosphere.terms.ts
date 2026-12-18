import type { Term } from '@/types/vocabulary.types';

export const atmosphereTerms: Term[] = [
  {
    name: 'Skybox',
    meaning:
      'A distant background around the scene that rotates with the view but stays far away as the camera moves.',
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
      'Fade distant surfaces into fog. A linear ramp changes between two distances. Exponential fog builds with optical depth.',
  },
  {
    name: 'Volumetric fog / froxels',
    meaning:
      'Fog with varying density and lighting throughout space. Froxels are cells in a view-aligned grid used by some renderers.',
  },
  {
    name: 'God rays / light shafts',
    meaning: 'Visible beams of light through gaps in fog or foliage.',
  },
  {
    name: 'Volumetric clouds',
    meaning:
      'Clouds have volume, density and changing light within them. Ray marching is one way to sample that volume.',
  },
  {
    name: 'Height fog',
    meaning:
      'Vary fog density with elevation, for example thick mist in a valley with clear air above.',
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
    meaning:
      'Water filters wavelengths and scatters light into haze. The colour changes with water type, depth, particles and illumination.',
  },
  {
    name: 'Refraction',
    meaning: 'Light bending as it passes between air, water or glass.',
  },
  {
    name: 'FFT ocean',
    meaning:
      'An FFT ocean converts a frequency spectrum into a wave field with a fast Fourier transform. Shore interaction needs separate treatment.',
  },
];
