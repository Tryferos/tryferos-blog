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
    meaning: 'Tasks can’t get stuck waiting forever on each other.',
  },
  {
    id: 'systems-livelock',
    name: 'Livelock',
    meaning: 'Tasks keep reacting to each other without making progress.',
  },
  {
    id: 'systems-starvation',
    name: 'Starvation',
    meaning: 'One task waits indefinitely while others keep running.',
  },
  {
    id: 'systems-race-conditions',
    name: 'Race conditions',
    meaning:
      'Timing or ordering changes an outcome, like two callbacks awarding the same pickup.',
  },
  {
    id: 'systems-linearizability',
    name: 'Linearizability',
    meaning:
      'Each operation appears to happen at one instant between its request and response.',
  },
  {
    id: 'systems-serializability',
    name: 'Serializability',
    meaning:
      'All transaction reads and writes must match some one-at-a-time order.',
  },
  {
    id: 'systems-eventual-consistency',
    name: 'Eventual consistency',
    meaning: 'Once updates stop and changes spread, all copies agree.',
  },
  {
    id: 'systems-idempotency',
    name: 'Idempotency',
    meaning: 'Repeating the same request has the same effect as doing it once.',
  },
  {
    id: 'systems-atomicity',
    name: 'Atomicity',
    meaning: 'A trade updates both inventories together or neither of them.',
  },
];
