import type { Term } from '@/types/vocabulary.types';

export const audioTerms: Term[] = [
  {
    name: 'Spatial audio / HRTF',
    meaning: '3D sound shaped by how ears and head filter it.',
  },
  {
    name: 'Occlusion / obstruction',
    meaning: 'Muffling sounds blocked by walls or objects.',
  },
  {
    name: 'Reverb zones / convolution reverb',
    meaning:
      'Echo that matches each space, often from recorded room responses.',
  },
  {
    name: 'Doppler effect',
    meaning: 'Pitch rising as a sound approaches and falling as it leaves.',
  },
  {
    name: 'Ambience beds',
    meaning: 'Continuous background sound layers that set a place.',
  },
  {
    name: 'Randomized variation (pitch, volume)',
    meaning: 'Small random changes so repeated sounds don’t feel robotic.',
  },
  {
    name: 'Audio LOD',
    meaning:
      'Simpler sounds and processing for distant or less important sources.',
  },
  {
    name: 'Adaptive / dynamic music',
    meaning: 'Music that shifts layers and intensity with what’s happening.',
  },
  {
    name: 'Sound priority / voice limiting',
    meaning:
      'Capping simultaneous sounds and dropping the least important ones.',
  },
];
