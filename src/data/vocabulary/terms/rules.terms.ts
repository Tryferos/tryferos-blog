import type { Term } from '@/types/vocabulary.types';

export const rulesTerms: Term[] = [
  {
    name: 'Objective / win condition',
    meaning:
      'An objective sets a task. A win condition decides when you’ve won.',
  },
  {
    name: 'Fail state / cost of failure',
    meaning: 'Define what ends an attempt and what it costs.',
  },
  {
    name: 'Lives and score',
    meaning: 'Lives count attempts left. Score tracks points earned.',
  },
  {
    name: 'Game states / pause and restart',
    meaning:
      'Switch between play, pause and a fresh start using explicit game states.',
  },
  {
    name: 'Checkpoint / respawn',
    meaning: 'A checkpoint marks where to resume after failure.',
  },
  {
    name: 'Save and load',
    meaning: 'Save game progress and restore it later.',
  },
  {
    name: 'Real-time vs turn-based play',
    meaning:
      'Real-time play runs continuously. Turn-based play gives each player a turn.',
  },
  {
    name: 'Turn, phase and legal move',
    meaning:
      'A turn belongs to a player. Its current phase determines which moves are allowed.',
  },
  {
    name: 'Initiative and action points',
    meaning:
      'Initiative sets turn order. Action points limit what you can do each turn.',
  },
  {
    name: 'Draw pile, hand and discard',
    meaning:
      'Draw cards into your hand and move used cards to the discard pile.',
  },
  {
    name: 'Puzzle hints, undo and softlocks',
    meaning:
      'Offer clues or undo so players can recover when a puzzle becomes unwinnable.',
  },
];
