import type { Term } from '@/types/vocabulary.types';

export const rulesTerms: Term[] = [
  {
    name: 'Objective / win condition',
    meaning:
      'An objective gives the player a task. A win condition decides when they succeed, like rescuing three travellers and reaching the exit.',
  },
  {
    name: 'Fail state / cost of failure',
    meaning:
      'Define what ends an attempt and what it costs. Running out of time might reset the room but preserve collected keys.',
  },
  {
    name: 'Lives and score',
    meaning:
      'Lives count attempts remaining. Score records performance. Decide what earns points, grants another life or breaks a tie.',
  },
  {
    name: 'Game states / pause and restart',
    meaning:
      'A state determines which rules run. Pause freezes the match timer. Resume keeps the score. Restart clears the run but preserves settings.',
  },
  {
    name: 'Checkpoint / respawn',
    meaning:
      'A checkpoint marks where to resume after failure. Respawn at camp with full health and unlocked routes intact.',
  },
  {
    name: 'Save and load',
    meaning:
      'Store enough state to resume later. Specify when autosave runs, which slots it can replace and what loads after quitting.',
  },
  {
    name: 'Real-time vs turn-based play',
    meaning:
      'Real-time play advances continuously. In turn-based play, participants take defined turns, which may have their own time limits.',
  },
  {
    name: 'Turn, phase and legal move',
    meaning:
      'A phase sets the current rules. In one turn, draw a card, play up to two, then discard. Reject a third play without spending it.',
  },
  {
    name: 'Initiative and action points',
    meaning:
      'Initiative decides who acts first. Action points limit how far a unit can move or how many actions it can take.',
  },
  {
    name: 'Draw pile, hand and discard',
    meaning:
      'Draw from the pile into your hand. Send played cards to the discard pile and specify when to reshuffle it.',
  },
  {
    name: 'Puzzle hints, undo and softlocks',
    meaning:
      'A softlock leaves play running with no path to progress. Offer a hint for confusion and undo or reset for a dead end.',
  },
];
