import type { Term } from '@/types/vocabulary.types';

export const systemsTerms: Term[] = [
  {
    name: 'Game loop / delta time',
    meaning:
      'Read input, update and draw repeatedly. Delta time measures time between steps.',
  },
  {
    name: 'Fixed timestep',
    meaning: 'Advance simulation in equal increments.',
    related: { section: 'game', id: 'systems-determinism' },
  },
  {
    name: 'Determinism',
    meaning:
      'Given the same starting state and inputs, each step produces the same state.',
  },
  {
    name: 'Seeded random number generation (RNG)',
    meaning:
      'A seed starts a repeatable random sequence for a given generator.',
  },
  {
    name: 'Object pooling',
    meaning:
      'Reuse inactive objects instead of repeatedly creating and destroying them.',
  },
  {
    aliases: ['systems-vacuously-true'],
    name: 'Invariants',
    meaning:
      'Rules that must hold throughout play, like an item belonging to only one inventory.',
  },
];
