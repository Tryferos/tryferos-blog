import type { Term } from '@/types/vocabulary.types';

export const multiplayerTerms: Term[] = [
  {
    name: 'Client-side prediction',
    meaning:
      'The client moves the player immediately, before the server confirms.',
  },
  {
    name: 'Server reconciliation',
    meaning:
      'Correcting predicted state with the server’s answer and replaying newer inputs.',
  },
  {
    name: 'Rubber-banding (network)',
    meaning: 'A player snapping back after a late server correction.',
  },
  {
    name: 'Entity interpolation',
    meaning:
      'Showing other players slightly in the past, blending between known positions.',
  },
  {
    name: 'Extrapolation / dead reckoning',
    meaning:
      'Guessing where something is now from its last known speed and heading.',
  },
  {
    name: 'Lag compensation / rewind',
    meaning: 'The server rewinds hitboxes to where the shooter saw them.',
  },
  {
    name: 'Rollback netcode',
    meaning:
      'Simulating ahead with predicted inputs, then rewinding and resimulating when real ones arrive.',
  },
  {
    name: 'Authoritative server',
    meaning: 'The server owns the true game state; clients only send inputs.',
  },
  {
    name: 'Tick rate',
    meaning: 'How many times per second the server updates the simulation.',
  },
  {
    name: 'Snapshot compression / delta encoding',
    meaning: 'Sending only what changed since the last acknowledged state.',
  },
  {
    name: 'Interest management / relevancy',
    meaning: 'Sending each client only the entities that matter to them.',
  },
  {
    name: 'Jitter buffer',
    meaning: 'A small queue that smooths uneven packet arrival.',
  },
  {
    name: 'Clock synchronization',
    meaning: 'Agreeing on a shared time between client and server.',
  },
  {
    name: 'Input-to-photon latency',
    meaning:
      'Total time from pressing a button to seeing the result on screen.',
  },
  {
    name: 'Bandwidth budget',
    meaning: 'The data per second each player can be sent.',
  },
  {
    name: 'Cheat resistance',
    meaning: 'Designing so the server never trusts what clients claim.',
  },
];
