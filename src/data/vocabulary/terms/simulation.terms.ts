import type { Term } from '@/types/vocabulary.types';

export const simulationTerms: Term[] = [
  {
    name: 'Entity component system (ECS)',
    meaning:
      'An entity identifies an object, components hold its data and systems process matching sets, like moving everything with position and velocity.',
  },
  {
    name: 'Spatial partitioning / grid and quadtree',
    meaning:
      'Group nearby objects so queries skip distant ones. A quadtree recursively divides crowded areas into four smaller regions.',
  },
  {
    id: 'systems-floating-point-determinism',
    name: 'Floating-point determinism',
    meaning:
      'Produce bit-identical floating-point results for the same operations across chosen devices. Specify precision, operation order and compiler settings.',
  },
  {
    id: 'systems-large-world-coordinates-origin-rebasing',
    name: 'Large-world coordinates vs origin rebasing',
    meaning:
      'Use higher precision to represent distant locations or shift the origin towards the player to reduce positional jitter.',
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
      'Organise data around the work performed. Reading nearby positions for many characters can reduce cache misses.',
  },
  {
    id: 'performance-memory-pools-allocation-free-frames',
    name: 'Memory pools vs allocation-free frames',
    meaning:
      'Reuse preallocated storage to reduce new allocations. Check the rest of the frame before calling it allocation-free.',
  },
];
