import type { Term } from '@/types/vocabulary.types';

export const geometryTerms: Term[] = [
  {
    name: 'Virtualized geometry / meshlets',
    meaning:
      'Splitting meshes into small clusters streamed and culled at the right detail.',
  },
  {
    name: 'Mesh shaders',
    meaning:
      'A GPU stage that builds and culls small batches of triangles directly.',
  },
  {
    name: 'Alpha to coverage',
    meaning:
      'Turning transparency into MSAA coverage for smoother cut-out edges.',
  },
  {
    name: 'Alpha testing vs alpha blending',
    meaning: 'Cutting pixels on or off versus mixing them by transparency.',
  },
  {
    name: 'Order-independent transparency',
    meaning: 'Correct transparency without sorting objects back to front.',
  },
  {
    name: 'Hair and fur strands',
    meaning: 'Rendering hair as many individual curves instead of cards.',
  },
  {
    name: 'Cloth simulation',
    meaning: 'Simulating fabric as a mesh of connected points.',
  },
  {
    name: 'Skinning / blend shapes',
    meaning:
      'Deforming meshes by bones, or by morphing between sculpted shapes.',
  },
  {
    name: 'Silhouette detail',
    meaning: 'Keeping outlines rich, since the silhouette is what reads first.',
  },
  {
    name: 'Bevelled edges / edge wear',
    meaning:
      'Rounding hard edges to catch light, and wearing them where they’d get worn.',
  },
];
