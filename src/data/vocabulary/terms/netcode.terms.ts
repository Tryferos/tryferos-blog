import type { Term } from '@/types/vocabulary.types';

export const netcodeTerms: Term[] = [
  {
    name: 'Ping / round-trip time (RTT)',
    meaning:
      'Measure how long a message takes to reach another machine and return. The two directions can take different amounts of time.',
  },
  {
    name: 'Jitter and packet loss',
    meaning:
      'Jitter is variation in arrival delay. Packet loss means some messages never arrive. Test both separately from steady latency.',
  },
  {
    name: 'Input delay / deterministic lockstep',
    meaning:
      'Lockstep advances each step with agreed inputs on all machines. Deliberate input delay gives messages time to arrive before play must wait.',
  },
  {
    name: 'Desync',
    meaning:
      'Machines that should agree produce different states. Compare state checksums by tick and replay inputs to locate the first divergence.',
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
    meaning:
      'The player visibly snaps back after a network correction. Difficulty rubber-banding changes competitive balance instead.',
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
      'Extrapolation estimates beyond the latest update. Dead reckoning uses a motion model and corrects it as fresh state arrives.',
  },
  {
    id: 'multiplayer-lag-compensation-rewind',
    name: 'Lag compensation / rewind',
    meaning:
      'One way to compensate for delay is to test a shot against past target positions. Specify which objects rewind and limit how far back.',
  },
  {
    id: 'multiplayer-rollback-netcode',
    name: 'Rollback netcode',
    meaning:
      'Predict missing inputs, then restore and resimulate if they differ. Avoid playing a sound twice when replaying the same hit.',
    related: {
      section: 'game',
      id: 'netcode-input-delay-deterministic-lockstep',
    },
  },
  {
    id: 'multiplayer-authoritative-server',
    name: 'Authoritative server',
    meaning:
      'The server has the final say over shared state. Clients can predict locally and send requests that the server validates.',
  },
  {
    id: 'multiplayer-tick-rate',
    name: 'Tick rate vs snapshot rate',
    meaning:
      'Tick rate counts simulation steps per second. Snapshot rate counts state updates sent over the network. Rendering has its own frame rate.',
  },
  {
    id: 'multiplayer-snapshot-compression-delta-encoding',
    name: 'Snapshot compression and delta encoding',
    meaning:
      'Compress state to reduce data size. Delta encoding sends differences from a shared baseline, often an acknowledged snapshot.',
  },
  {
    id: 'multiplayer-interest-management-relevancy',
    name: 'Interest management / relevancy',
    meaning: 'Sending each client only the entities that matter to them.',
  },
  {
    id: 'multiplayer-jitter-buffer',
    name: 'Jitter buffer',
    meaning:
      'Queue arriving updates briefly to smooth irregular delivery. A longer buffer can hide more jitter but adds delay.',
  },
  {
    id: 'multiplayer-clock-synchronization',
    name: 'Clock synchronization',
    meaning:
      'Estimate clock offset and drift so events can share a timeline despite changing network delays.',
  },
  {
    id: 'multiplayer-bandwidth-budget',
    name: 'Bandwidth budget',
    meaning:
      'Budget incoming and outgoing data per second, including overhead and bursts when many objects change.',
  },
  {
    id: 'multiplayer-cheat-resistance',
    name: 'Cheat resistance',
    meaning:
      'Check important actions against game rules on the server, such as whether a trade contains items the player owns.',
    related: { section: 'game', id: 'multiplayer-authoritative-server' },
  },
];
