import type { Term } from '@/types/vocabulary.types';

export const multiplayerTerms: Term[] = [
  {
    name: 'Local co-op / split screen',
    meaning:
      'Players share one device and may share a screen or use split views.',
  },
  {
    id: 'fun-social-presence',
    name: 'Social presence',
    meaning: 'The sense that others share your world.',
  },
  {
    name: 'Matchmaking and lobbies',
    meaning: 'Matchmaking finds players. A lobby gathers them before play.',
  },
  {
    name: 'Peer-to-peer, host and dedicated server',
    meaning:
      'Players connect directly, use a player’s device as host or join a separate server.',
  },
  {
    name: 'Late join, reconnect and host migration',
    meaning:
      'Join mid-game, return after a disconnect or transfer hosting to another player.',
  },
  {
    name: 'Spectator mode and shared pause',
    meaning: 'Let people watch a match or pause play for everyone.',
  },
];
