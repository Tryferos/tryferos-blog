import type { Term } from '@/types/vocabulary.types';

export const reflectionTerms: Term[] = [
  {
    name: 'Screen-space reflections (SSR)',
    meaning:
      'Reflecting what’s already on screen by marching through the depth buffer.',
  },
  {
    name: 'Ray-traced reflections',
    meaning:
      'Reflections from rays that can see off-screen and hidden objects.',
  },
  {
    name: 'Planar reflections',
    meaning: 'Rendering the scene again mirrored for perfect flat reflections.',
  },
  {
    name: 'Reflection probes / box projection',
    meaning:
      'Captured cubemaps, warped to a room’s box shape so reflections line up.',
  },
  {
    name: 'Glossy reflections',
    meaning: 'Blurry reflections from rough surfaces.',
  },
  {
    name: 'Hybrid reflections (screen-space + ray traced + probe fallback)',
    meaning:
      'Using screen-space first, ray tracing where that fails, and probes as a last resort.',
  },
];
