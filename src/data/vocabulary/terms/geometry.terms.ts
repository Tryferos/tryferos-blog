import type { Term } from '@/types/vocabulary.types';

export const geometryTerms: Term[] = [
  {
    name: 'Alpha testing vs alpha blending',
    meaning:
      'Cut out pixels above or below a threshold for leaves. Blend partially transparent pixels for glass and account for drawing order.',
  },
  {
    id: 'geometry-hair-and-fur-strands',
    name: 'Hair strands vs cards',
    meaning:
      'Render individual curves for fine detail or textured strips for larger locks. Compare the cost at gameplay distance.',
  },
  {
    name: 'Cloth simulation',
    meaning:
      'Model flexible fabric responding to constraints, wind and collisions. A mesh of linked points is one approach.',
  },
  {
    id: 'geometry-skinning-blend-shapes',
    name: 'Skinning vs blend shapes',
    meaning:
      'Skinning moves vertices with joints. Blend shapes interpolate sculpted forms. Both can contribute to one expression.',
  },
  {
    name: 'Silhouette detail',
    meaning:
      'Check whether a character’s outline reads at gameplay scale against a busy background. Clarify the pose before adding detail.',
  },
  {
    id: 'geometry-bevelled-edges-edge-wear',
    name: 'Bevelled edges vs edge wear',
    meaning:
      'A bevel changes shape or shading to catch light. A wear mask changes the surface condition along an edge.',
  },
];
