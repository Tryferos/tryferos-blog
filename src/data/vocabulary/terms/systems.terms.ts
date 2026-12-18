import type { Term } from '@/types/vocabulary.types';

export const systemsTerms: Term[] = [
  {
    name: 'Game loop / delta time',
    meaning:
      'Read input, update state and draw. Delta time is elapsed time between updates. Use it to keep a four-unit-per-second walk consistent at different frame rates.',
  },
  {
    name: 'Fixed timestep',
    meaning:
      'Advance simulation in equal increments. Rendering can run at another rate and interpolate between states. Equal steps alone cannot guarantee identical replays.',
    related: { section: 'game', id: 'systems-determinism' },
  },
  {
    name: 'Determinism',
    meaning:
      'Given the same starting state and inputs, each step produces the same state. Include random seeds and update order when reproducing a run.',
  },
  {
    name: 'Seeded random number generation (RNG)',
    meaning:
      'A seed starts a repeatable random sequence for a given generator. Store the seed, generator version and call order for reproduction.',
  },
  {
    name: 'Object pooling',
    meaning:
      'Reuse inactive objects instead of repeatedly creating and destroying them. Reset velocity, timers and ownership when reusing a projectile.',
  },
  {
    aliases: ['systems-vacuously-true'],
    name: 'Invariants',
    meaning:
      'Rules that must hold throughout play, like an item belonging to only one inventory. Check that the test actually attempts a transfer.',
  },
];
