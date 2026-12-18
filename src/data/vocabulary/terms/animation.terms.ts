import type { Term } from '@/types/vocabulary.types';

export const animationTerms: Term[] = [
  {
    name: 'Idle, locomotion and blending',
    meaning:
      'Blend from standing to walking and running as speed rises. Match footfalls to prevent feet sliding across the ground.',
  },
  {
    name: 'Animation events / notifies',
    meaning:
      'Trigger a sound when a foot meets the ground or open a hitbox during a swing. Cancel events when the move ends early.',
  },
  {
    id: 'game-feel-animation-principles-anticipation-follow-through-overshoot',
    name: 'Anticipation, follow-through and overshoot',
    meaning:
      'A wind-up prepares a swing. A cape keeps moving after the body stops. A hand passes its target and settles back.',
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
      'Extract movement or rotation from the animation and apply it to the character. Collision can still constrain the result.',
  },
  {
    id: 'game-feel-motion-matching',
    name: 'Motion matching',
    meaning:
      'Search recorded motion for a segment that fits the current pose and intended path, then blend into it.',
  },
  {
    id: 'game-feel-inverse-kinematics-ik-foot-planting',
    name: 'Inverse kinematics (IK) / foot planting',
    meaning:
      'IK solves joint angles to reach a target. Foot planting keeps a foot anchored during contact on uneven ground.',
  },
  {
    id: 'game-feel-procedural-animation',
    name: 'Procedural animation',
    meaning:
      'Generate or adjust motion at runtime, like reaching for a moving handle while a recorded walk cycle plays.',
  },
  {
    id: 'game-feel-ragdoll-active-ragdoll',
    name: 'Ragdoll vs active ragdoll',
    meaning:
      'A ragdoll responds to physics. An active ragdoll drives joints towards a pose while forces can still knock it over.',
  },
];
