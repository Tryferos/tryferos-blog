import type { Term } from '@/types/vocabulary.types';

export const servicesTerms: Term[] = [
  {
    id: 'systems-liveness',
    name: 'Liveness',
    meaning:
      'A required outcome eventually happens, like every queued match starting or timing out.',
  },
  {
    id: 'systems-deadlock-freedom',
    name: 'Deadlock freedom',
    meaning:
      'Tasks cannot end up permanently blocked waiting for each other, like two trades each holding an item the other needs.',
  },
  {
    id: 'systems-livelock',
    name: 'Livelock',
    meaning:
      'Tasks keep reacting without progressing, like two services repeatedly withdrawing and retrying the same trade together.',
  },
  {
    id: 'systems-starvation',
    name: 'Starvation',
    meaning:
      'One task waits indefinitely while others progress, like a low-priority streaming job that never gets a turn.',
  },
  {
    id: 'systems-race-conditions',
    name: 'Race conditions',
    meaning:
      'Timing or ordering changes an outcome, like two callbacks awarding the same pickup. This can happen even on one thread.',
  },
  {
    id: 'systems-linearizability',
    name: 'Linearizability',
    meaning:
      'Each operation appears to take effect at one instant between its request and reply, respecting the order of non-overlapping operations.',
  },
  {
    id: 'systems-serializability',
    name: 'Serializability',
    meaning:
      'All transaction reads and writes must match some one-at-a-time order. Equal final balances alone can hide a problem.',
  },
  {
    id: 'systems-eventual-consistency',
    name: 'Eventual consistency',
    meaning:
      'Copies of a leaderboard can temporarily disagree but converge once updates stop and changes propagate.',
  },
  {
    id: 'systems-idempotency',
    name: 'Idempotency',
    meaning:
      'Repeating the same request has the same effect as doing it once. Retrying a reward claim grants only one item.',
  },
  {
    id: 'systems-atomicity',
    name: 'Atomicity',
    meaning:
      'A trade updates both inventories together or neither of them. A failed transfer cannot leave one side empty-handed.',
  },
];
