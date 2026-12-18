import type { Term } from '@/types/vocabulary.types';

export const reflectionsTerms: Term[] = [
  {
    name: 'Screen-space reflections (SSR)',
    meaning:
      'Trace through screen depth to reflect visible detail. A reflected object can disappear when its source leaves the view.',
  },
  {
    name: 'Ray-traced reflections',
    meaning:
      'Trace into the scene to include off-screen objects that are present in the tracing representation.',
  },
  {
    name: 'Planar reflections',
    meaning:
      'Render a mirrored camera view for a flat surface. Resolution, clipping and update rate affect cost and quality.',
  },
  {
    id: 'reflections-reflection-probes-box-projection',
    name: 'Reflection probes and box projection',
    meaning:
      'A probe captures its surroundings in a cubemap. Box projection adjusts the lookup to better match nearby walls.',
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
      'Combine methods, for example screen-space detail, traced rays for missing areas and probe data as a fallback.',
  },
];
