import type { Term } from '@/types/vocabulary.types';

export const gpuTerms: Term[] = [
  {
    id: 'performance-bandwidth-bound-fill-rate-bound',
    name: 'Bandwidth vs fill rate',
    meaning:
      'A frame can be limited by moving data or by processing pixels. Test memory traffic and resolution separately.',
  },
  {
    id: 'performance-state-changes',
    name: 'State changes',
    meaning:
      'A renderer can change pipelines, textures or blend settings between draws. Measure the cost before reorganising the order.',
  },
  {
    id: 'performance-gpu-driven-rendering',
    name: 'GPU-driven rendering',
    meaning:
      'The GPU selects visible work and can prepare draws for ordinary instances or clustered meshes with less CPU involvement.',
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
    meaning:
      'Feature switches generate shader variants. More combinations can increase build time, storage and pipeline count.',
  },
  {
    id: 'performance-register-pressure-occupancy',
    name: 'Register pressure and occupancy',
    meaning:
      'High register use can limit how many groups of threads stay resident at once. Higher occupancy alone does not ensure better performance.',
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
      'Virtualised geometry manages detail and residency. Meshlets group triangles for processing and can work without a streaming system.',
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
    meaning:
      'Combine transparent layers without requiring pre-sorted objects. Some methods approximate the resulting colour.',
  },
];
