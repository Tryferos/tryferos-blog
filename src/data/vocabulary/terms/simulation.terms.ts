import type { Term } from '@/types/vocabulary.types';

export const simulationTerms: Term[] = [
  {
    name: 'Entity component system (ECS)',
    meaning:
      'Entities identify objects, components hold data and systems act on that data.',
  },
  {
    name: 'Spatial partitioning / grid and quadtree',
    meaning:
      'Split space into grid cells or subdivide busy areas into four smaller regions.',
  },
  {
    id: 'systems-floating-point-determinism',
    name: 'Floating-point determinism',
    meaning:
      'Get identical floating-point results for the same operations across devices.',
  },
  {
    id: 'systems-large-world-coordinates-origin-rebasing',
    name: 'Large-world coordinates vs origin rebasing',
    meaning:
      'Use higher precision or move the origin closer to prevent jitter far from zero.',
  },
  {
    id: 'performance-job-system-multithreading',
    name: 'Job system / multithreading',
    meaning:
      'Divide work into jobs for available workers. Some tasks still need to run in order.',
  },
  {
    id: 'performance-data-oriented-design-cache-locality',
    name: 'Data-oriented design and cache locality',
    meaning:
      'Store data used together close in memory so the CPU can fetch it efficiently.',
  },
  {
    id: 'performance-memory-pools-allocation-free-frames',
    name: 'Memory pools vs allocation-free frames',
    meaning:
      'Pools reuse objects. Allocation-free frames request no new memory.',
  },
];
