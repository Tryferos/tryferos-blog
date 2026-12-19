import type { Term } from '@/types/vocabulary.types';

export const netcodeTerms: Term[] = [
  {
    name: 'Ping / round-trip time (RTT)',
    meaning:
      'Measure how long a message takes to reach another machine and return.',
  },
  {
    name: 'Jitter and packet loss',
    meaning:
      'Jitter varies packet arrival times. Packet loss means some never arrive.',
  },
  {
    name: 'Input delay / deterministic lockstep',
    meaning:
      'Delay inputs so every machine can advance each step with the same actions.',
  },
  {
    name: 'Desync',
    meaning: 'Machines that should agree produce different states.',
  },
  {
    id: 'multiplayer-client-side-prediction',
    name: 'Client-side prediction',
    meaning:
      'The client moves the player immediately, before the server confirms.',
  },
  {
    id: 'multiplayer-server-reconciliation',
    name: 'Server reconciliation',
    meaning:
      'Correcting predicted state with the server’s answer and replaying newer inputs.',
  },
  {
    id: 'multiplayer-rubber-banding-network',
    name: 'Rubber-banding (network)',
    meaning: 'The player visibly snaps back after a network correction.',
    related: { section: 'game', id: 'fun-rubber-banding-difficulty' },
  },
  {
    id: 'multiplayer-entity-interpolation',
    name: 'Entity interpolation',
    meaning:
      'Showing other players slightly in the past, blending between known positions.',
  },
  {
    id: 'multiplayer-extrapolation-dead-reckoning',
    name: 'Extrapolation / dead reckoning',
    meaning:
      'Predict the next position from the last known position and velocity.',
  },
  {
    id: 'multiplayer-lag-compensation-rewind',
    name: 'Lag compensation / rewind',
    meaning:
      'One way to compensate for delay is to test a shot against past target positions.',
  },
  {
    id: 'multiplayer-rollback-netcode',
    name: 'Rollback netcode',
    meaning:
      'Predict missing inputs, then restore and resimulate if they differ.',
    related: {
      section: 'game',
      id: 'netcode-input-delay-deterministic-lockstep',
    },
  },
  {
    id: 'multiplayer-authoritative-server',
    name: 'Authoritative server',
    meaning: 'The server has the final say over shared state.',
  },
  {
    id: 'multiplayer-tick-rate',
    name: 'Tick rate vs snapshot rate',
    meaning:
      'Tick rate counts simulation steps. Snapshot rate counts state updates sent.',
  },
  {
    id: 'multiplayer-snapshot-compression-delta-encoding',
    name: 'Snapshot compression and delta encoding',
    meaning: 'Send only what changed since a known snapshot to save bandwidth.',
  },
  {
    id: 'multiplayer-interest-management-relevancy',
    name: 'Interest management / relevancy',
    meaning: 'Sending each client only the entities that matter to them.',
  },
  {
    id: 'multiplayer-jitter-buffer',
    name: 'Jitter buffer',
    meaning: 'Queue arriving updates briefly to smooth irregular delivery.',
  },
  {
    id: 'multiplayer-clock-synchronization',
    name: 'Clock synchronization',
    meaning: 'Estimate clock differences so networked events share a timeline.',
  },
  {
    id: 'multiplayer-bandwidth-budget',
    name: 'Bandwidth budget',
    meaning:
      'Allow for routine data, overhead and bursts of traffic in both directions.',
  },
  {
    id: 'multiplayer-cheat-resistance',
    name: 'Cheat resistance',
    meaning: 'Have the server verify moves, trades and rewards.',
    related: { section: 'game', id: 'multiplayer-authoritative-server' },
  },
];
