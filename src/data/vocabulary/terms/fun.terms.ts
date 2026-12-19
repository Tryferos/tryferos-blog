import type { Term } from '@/types/vocabulary.types';

export const funTerms: Term[] = [
  {
    name: 'Core loop',
    meaning:
      'The repeated cycle of player actions, such as scout, gather and return.',
    related: { section: 'game', id: 'systems-game-loop-delta-time' },
  },
  {
    name: 'Meta loop',
    meaning: 'Progress between runs, like earning upgrades to try next time.',
  },
  {
    name: 'Mechanics, dynamics and aesthetics (MDA)',
    meaning: 'Rules shape how play unfolds and how it feels.',
  },
  {
    name: 'Flow',
    meaning: 'Deep focus during play when the challenge matches your skill.',
  },
  {
    name: 'Emergence',
    meaning: 'Interacting rules produce unexpected situations.',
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
      'A ledge allows climbing. A painted edge signals that you can climb it.',
  },
  {
    id: 'fun-discoverability-secrets',
    name: 'Discoverability vs secrets',
    meaning:
      'Make core actions easy to find and leave optional rewards for curious players.',
  },
  {
    name: 'Intrinsic vs extrinsic motivation',
    meaning: 'Playing for its own sake versus for rewards, points or praise.',
  },
  {
    name: 'Mastery curve',
    meaning:
      'The progression from learning a move to applying it under pressure.',
  },
  {
    name: 'Skill floor and skill ceiling',
    meaning: 'The skill needed to start versus the room left for mastery.',
  },
  {
    id: 'fun-difficulty-curve-pacing',
    name: 'Difficulty curve vs pacing',
    meaning:
      'Difficulty sets how hard play gets. Pacing sets when pressure rises or eases.',
  },
  {
    name: 'Dynamic difficulty adjustment',
    meaning: 'Adjust the challenge as players improve or struggle.',
  },
  {
    name: 'Positive and negative feedback loops',
    meaning:
      'Positive feedback amplifies a change. Negative feedback counteracts it.',
  },
  {
    id: 'fun-rubber-banding-difficulty',
    name: 'Catch-up mechanics / rubber-banding',
    meaning:
      'Help trailing competitors close a gap or limit a leader’s advantage.',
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
    meaning: 'Let players feel powerful by easily beating once-tough enemies.',
  },
  {
    id: 'fun-onboarding-first-time-user-experience-ftue',
    name: 'Onboarding / first-time experience (FTUE)',
    meaning: 'Introduce goals, controls and feedback over the first sessions.',
  },
  {
    name: 'Teach by doing',
    meaning:
      'Offer a safe first attempt, then ask players to use the same move under pressure.',
  },
  {
    name: 'Replayability',
    meaning: 'New routes, goals or strategies give players a reason to return.',
  },
];
