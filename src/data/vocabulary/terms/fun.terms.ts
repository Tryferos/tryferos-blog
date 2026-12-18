import type { Term } from '@/types/vocabulary.types';

export const funTerms: Term[] = [
  {
    name: 'Core loop',
    meaning:
      'The repeated cycle of player actions, such as scout, gather and return. A game loop is the code that updates the simulation.',
    related: { section: 'game', id: 'systems-game-loop-delta-time' },
  },
  {
    name: 'Meta loop',
    meaning:
      'The longer cycle around individual runs, like earning upgrades after a match and trying a new build next time.',
  },
  {
    name: 'Mechanics, dynamics and aesthetics (MDA)',
    meaning:
      'Rules shape behaviour in play, which creates feelings. A shared oxygen supply can make two players coordinate and feel tension.',
  },
  {
    name: 'Flow',
    meaning:
      'Sustained absorption in play. Matching challenge to skill can help, alongside clear goals and feedback.',
  },
  {
    name: 'Emergence',
    meaning:
      'Interacting rules produce unexpected situations. Wind spreading fire might open a route through a wooden barrier.',
  },
  {
    name: 'Systemic design',
    meaning:
      'Use rules that work across many objects, like fire spreading to every type of dry wood.',
  },
  {
    id: 'fun-affordance',
    aliases: ['fun-signifiers'],
    related: { section: 'design', id: 'ux-principles-affordances-signifiers' },
    name: 'Affordances and signifiers',
    meaning:
      'A ledge affords climbing. A worn edge, sound or vibration can signal that the action is available.',
  },
  {
    id: 'fun-discoverability-secrets',
    name: 'Discoverability vs secrets',
    meaning:
      'Discoverability is how readily players find a possibility. Make the exit easy to spot while hinting at a hidden room.',
  },
  {
    name: 'Intrinsic vs extrinsic motivation',
    meaning: 'Playing for its own sake versus for rewards, points or praise.',
  },
  {
    name: 'Mastery curve',
    meaning:
      'The progression from learning a move to applying it under pressure. Show which challenge demonstrates each new skill.',
  },
  {
    name: 'Skill floor and skill ceiling',
    meaning:
      'The floor is the skill needed to participate effectively. The ceiling is how far practice can improve performance.',
  },
  {
    id: 'fun-difficulty-curve-pacing',
    name: 'Difficulty curve vs pacing',
    meaning:
      'Difficulty tracks the challenge. Pacing sets the rhythm of action and rest. A quiet room can separate two equally hard fights.',
  },
  {
    name: 'Dynamic difficulty adjustment',
    meaning:
      'Adapt challenge to recent performance, such as easing enemy accuracy after repeated failures. Make automatic help optional.',
  },
  {
    name: 'Positive and negative feedback loops',
    meaning:
      'Positive feedback amplifies a change, like extra income for the leader. Negative feedback counteracts it by giving trailing players more options.',
  },
  {
    id: 'fun-rubber-banding-difficulty',
    name: 'Catch-up mechanics / rubber-banding',
    meaning:
      'Help trailing competitors close a gap or limit a leader’s advantage. Network rubber-banding is a separate position correction.',
    related: { section: 'game', id: 'multiplayer-rubber-banding-network' },
  },
  {
    name: 'Risk vs reward',
    meaning: 'Bigger payoffs for taking bigger chances.',
  },
  {
    name: 'Meaningful choice',
    meaning: 'A decision with real trade-offs and visible consequences.',
  },
  {
    name: 'Player agency',
    meaning: 'The player’s power to shape what happens.',
  },
  {
    name: 'Player expression',
    meaning: 'Room for players to show style and personality in how they play.',
  },
  {
    name: 'Power fantasy',
    meaning:
      'Give players a sense of exceptional ability, like a late upgrade that lets them sweep through earlier threats.',
  },
  {
    id: 'fun-onboarding-first-time-user-experience-ftue',
    name: 'Onboarding / first-time experience (FTUE)',
    meaning:
      'Introduce goals, controls and feedback over the first sessions. Let returning players skip familiar steps.',
  },
  {
    name: 'Teach by doing',
    meaning:
      'Offer a safe first attempt, then ask players to use the same move under pressure. Let them retry immediately.',
  },
  {
    name: 'Replayability',
    meaning:
      'Alternate routes, strategies, objectives and starting conditions give people a reason to return.',
  },
];
