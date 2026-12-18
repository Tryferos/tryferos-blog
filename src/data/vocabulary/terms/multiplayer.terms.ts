import type { Term } from '@/types/vocabulary.types';

export const multiplayerTerms: Term[] = [
  {
    name: 'Local co-op / split screen',
    meaning:
      'People play on one device. Use a shared camera when they stay together or split the view when they move apart.',
  },
  {
    id: 'fun-social-presence',
    name: 'Social presence',
    meaning:
      'The sense that others share your world. Nearby footsteps, teammate pings and emotes can convey it without voice chat.',
  },
  {
    name: 'Matchmaking and lobbies',
    meaning:
      'Matchmaking finds compatible players. A lobby lets the group choose teams, set rules and ready up before a round.',
  },
  {
    name: 'Peer-to-peer, host and dedicated server',
    meaning:
      'Peers can communicate directly. A player can host a match, or a separate server can run it without relying on a player staying connected.',
  },
  {
    name: 'Late join, reconnect and host migration',
    meaning:
      'Send the current match state to newcomers. Restore a returning player’s slot and decide who takes over if the host leaves.',
  },
  {
    name: 'Spectator mode and shared pause',
    meaning:
      'Let observers follow a player without controlling them. Decide whether opening a menu pauses everyone or only blocks local input.',
  },
];
