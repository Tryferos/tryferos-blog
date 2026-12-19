import type { Term } from '@/types/vocabulary.types';

export const reflectionsTerms: Term[] = [
  {
    name: 'Screen-space reflections (SSR)',
    meaning: 'Trace through screen depth to reflect visible detail.',
  },
  {
    name: 'Ray-traced reflections',
    meaning:
      'Trace rays through the scene to reflect objects outside the camera view.',
  },
  {
    name: 'Planar reflections',
    meaning: 'Render a mirrored camera view for a flat surface.',
  },
  {
    id: 'reflections-reflection-probes-box-projection',
    name: 'Reflection probes and box projection',
    meaning: 'Align captured reflections with the walls of a room.',
    related: { section: 'game', id: 'light-light-probes-reflection-probes' },
  },
  {
    name: 'Glossy reflections',
    meaning: 'Blurry reflections from rough surfaces.',
  },
  {
    id: 'reflections-hybrid-reflections-screen-space-ray-traced-probe-fallback',
    name: 'Hybrid reflections',
    meaning:
      'Combine screen reflections with traced rays or probes to fill missing details.',
  },
];
