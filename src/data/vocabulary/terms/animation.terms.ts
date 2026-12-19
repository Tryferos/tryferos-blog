import type { Term } from '@/types/vocabulary.types';

export const animationTerms: Term[] = [
  {
    name: 'Idle, locomotion and blending',
    meaning:
      'Blend standing and movement animations as the character changes speed.',
  },
  {
    name: 'Animation events / notifies',
    meaning:
      'Trigger a sound when a foot meets the ground or open a hitbox during a swing.',
  },
  {
    id: 'game-feel-animation-principles-anticipation-follow-through-overshoot',
    name: 'Anticipation, follow-through and overshoot',
    meaning: 'Wind up, move past the target and let trailing parts settle.',
  },
  {
    id: 'game-feel-squash-and-stretch',
    name: 'Squash and stretch',
    meaning: 'Deforming a shape to show speed, weight and impact.',
  },
  {
    id: 'game-feel-easing-curves',
    related: { section: 'design', id: 'motion-easing-curves' },
    name: 'Easing curves',
    meaning:
      'Vary speed through a movement. A menu can open quickly and ease into its resting position.',
  },
  {
    id: 'game-feel-root-motion',
    name: 'Root motion',
    meaning:
      'Extract movement or rotation from the animation and apply it to the character.',
  },
  {
    id: 'game-feel-motion-matching',
    name: 'Motion matching',
    meaning:
      'Find a recorded pose that fits the current motion and intended path, then blend into it.',
  },
  {
    id: 'game-feel-inverse-kinematics-ik-foot-planting',
    name: 'Inverse kinematics (IK) / foot planting',
    meaning:
      'Solve joint angles to reach a target, like keeping a foot planted on uneven ground.',
  },
  {
    id: 'game-feel-procedural-animation',
    name: 'Procedural animation',
    meaning:
      'Generate movement during play, like a hand reaching for a moving handle.',
  },
  {
    id: 'game-feel-ragdoll-active-ragdoll',
    name: 'Ragdoll vs active ragdoll',
    meaning:
      'A ragdoll goes limp. An active ragdoll uses forces to hold a pose.',
  },
];
