import type { Term } from '@/types/vocabulary.types';

export const geometryTerms: Term[] = [
  {
    name: 'Alpha testing vs alpha blending',
    meaning:
      'Alpha testing discards pixels below a threshold. Blending mixes colours by opacity.',
  },
  {
    id: 'geometry-hair-and-fur-strands',
    name: 'Hair strands vs cards',
    meaning: 'Render individual hairs or group them on textured strips.',
  },
  {
    name: 'Cloth simulation',
    meaning:
      'Model flexible fabric responding to constraints, wind and collisions.',
  },
  {
    id: 'geometry-skinning-blend-shapes',
    name: 'Skinning vs blend shapes',
    meaning:
      'Skinning moves vertices with bones. Blend shapes mix preset mesh poses.',
  },
  {
    name: 'Silhouette detail',
    meaning:
      'Keep characters recognisable by outline alone against a busy background.',
  },
  {
    id: 'geometry-bevelled-edges-edge-wear',
    name: 'Bevelled edges vs edge wear',
    meaning:
      'Bevels round edges to catch light. Wear adds marks where surfaces rub.',
  },
];
