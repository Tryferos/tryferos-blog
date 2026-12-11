import type { Term } from '@/types/vocabulary.types';

export const systemsTerms: Term[] = [
  {
    name: 'Liveness',
    meaning:
      'Something good eventually happens; the system keeps making progress.',
  },
  {
    name: 'Deadlock freedom',
    meaning: 'No set of tasks can end up waiting on each other forever.',
  },
  {
    name: 'Livelock',
    meaning: 'Tasks keep reacting to each other but never get anywhere.',
  },
  {
    name: 'Starvation',
    meaning: 'A task never gets its turn because others keep winning.',
  },
  {
    name: 'Race conditions',
    meaning: 'Results that depend on which thread happens to get there first.',
  },
  {
    name: 'Linearizability',
    meaning:
      'Every operation appears to happen instantly at one point between its start and end.',
  },
  {
    name: 'Serializability',
    meaning:
      'Concurrent transactions end with the same result as some one-at-a-time order.',
  },
  {
    name: 'Eventual consistency',
    meaning:
      'Replicas may disagree for a while but converge when updates stop.',
  },
  {
    name: 'Idempotency',
    meaning: 'Doing an operation twice has the same effect as doing it once.',
  },
  {
    name: 'Atomicity',
    meaning: 'An operation completes fully or not at all, never halfway.',
  },
  {
    name: 'Determinism',
    meaning: 'The same inputs always give exactly the same outputs.',
  },
  {
    name: 'Fixed timestep',
    meaning:
      'Advancing the simulation in equal steps, regardless of frame rate.',
  },
  {
    name: 'Floating-point determinism',
    meaning:
      'Getting bit-identical float results across machines and compilers.',
  },
  {
    name: 'Large-world coordinates / origin rebasing',
    meaning:
      'Moving the world origin near the player to avoid float precision loss far away.',
  },
  {
    name: 'Invariants',
    meaning: 'Conditions that must always hold, checked to catch bugs.',
  },
  {
    name: 'Vacuously true',
    meaning: 'A rule that holds only because there was nothing to check.',
  },
  {
    name: 'Fuzzing',
    meaning: 'Throwing random or malformed inputs at code to find crashes.',
  },
  {
    name: 'Property-based testing',
    meaning:
      'Testing that a rule holds for many generated inputs, not a few examples.',
  },
  {
    name: 'Golden / snapshot tests',
    meaning: 'Comparing output against a saved known-good result.',
  },
  {
    name: 'Regression gates',
    meaning: 'Checks that block a change if it makes a metric or test worse.',
  },
];
