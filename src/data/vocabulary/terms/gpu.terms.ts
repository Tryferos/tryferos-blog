import type { Term } from '@/types/vocabulary.types';

export const gpuTerms: Term[] = [
  {
    id: 'performance-bandwidth-bound-fill-rate-bound',
    name: 'Bandwidth vs fill rate',
    meaning:
      'Bandwidth limits data transfer. Fill rate limits how fast pixels are drawn.',
  },
  {
    id: 'performance-state-changes',
    name: 'State changes',
    meaning:
      'A renderer can change pipelines, textures or blend settings between draws.',
  },
  {
    id: 'performance-gpu-driven-rendering',
    name: 'GPU-driven rendering',
    meaning:
      'Let the GPU pick visible objects and prepare draws to reduce CPU work.',
  },
  {
    id: 'performance-indirect-draws',
    name: 'Indirect draws',
    meaning:
      'Draw arguments come from a buffer. The CPU or GPU can populate it.',
  },
  {
    id: 'performance-hierarchical-z-buffer-hzb',
    name: 'Hierarchical Z-buffer (HZB)',
    meaning:
      'A pyramid of depth values lets the renderer quickly test whether an object is hidden.',
  },
  {
    id: 'performance-shader-permutations',
    name: 'Shader permutations',
    meaning: 'Feature switches generate shader variants.',
  },
  {
    id: 'performance-register-pressure-occupancy',
    name: 'Register pressure and occupancy',
    meaning:
      'Using more registers per thread can limit how many threads run at once.',
  },
  {
    id: 'performance-async-compute',
    name: 'Async compute',
    meaning:
      'Independent compute and graphics tasks can overlap when the GPU and schedule allow it.',
  },
  {
    id: 'performance-variable-rate-shading-vrs',
    name: 'Variable rate shading (VRS)',
    meaning:
      'Shade different regions at different rates while keeping the output resolution fixed.',
  },
  {
    id: 'geometry-virtualized-geometry-meshlets',
    name: 'Virtualised geometry vs meshlets',
    meaning:
      'Meshlets group triangles. Virtualised geometry streams detail as needed.',
  },
  {
    id: 'geometry-mesh-shaders',
    name: 'Mesh shaders',
    meaning:
      'GPU programs emit small groups of geometry and can reject unnecessary work before rasterisation.',
  },
  {
    id: 'geometry-alpha-to-coverage',
    name: 'Alpha to coverage',
    meaning:
      'Translate opacity to a multisample coverage mask to soften cutout edges, such as foliage.',
  },
  {
    id: 'geometry-order-independent-transparency',
    name: 'Order-independent transparency',
    meaning: 'Combine transparent layers without requiring pre-sorted objects.',
  },
];
