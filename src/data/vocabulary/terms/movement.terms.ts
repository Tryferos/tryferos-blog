import type { Term } from '@/types/vocabulary.types';

export const movementTerms: Term[] = [
  {
    id: 'game-feel-acceleration-curves',
    name: 'Acceleration curves',
    meaning: 'How velocity builds after a movement input.',
  },
  {
    id: 'game-feel-deceleration-friction-curves',
    name: 'Braking, friction and deceleration',
    meaning:
      'Set how quickly movement slows on release, on different surfaces or when reversing.',
  },
  {
    name: 'Sprint, dash and dodge',
    meaning:
      'Sprint to run faster, dash for a burst of speed or dodge to evade a hit.',
  },
  {
    name: 'Wall jump / wall slide',
    meaning: 'Slow a fall against a wall and push away from it on jump.',
  },
  {
    id: 'game-feel-coyote-time',
    name: 'Coyote time',
    meaning: 'A brief window to jump after leaving a ledge.',
    related: { section: 'game', id: 'game-feel-jump-buffering' },
  },
  {
    id: 'game-feel-air-control',
    name: 'Air control',
    meaning: 'How much a player can steer while airborne.',
  },
  {
    name: 'Gravity and terminal velocity',
    meaning: 'Gravity speeds up a fall until it reaches its speed limit.',
  },
  {
    id: 'game-feel-variable-jump-height',
    name: 'Variable jump height',
    meaning: 'Releasing jump early cuts the jump short.',
  },
  {
    id: 'game-feel-apex-hang-gravity-modulation',
    name: 'Apex hang / fall gravity',
    meaning: 'Reduce gravity near the top of a jump to extend airtime.',
    related: { section: 'game', id: 'game-feel-fast-fall' },
  },
  {
    id: 'game-feel-fast-fall',
    name: 'Fast fall',
    meaning: 'Pressing down mid-air drops the player faster.',
  },
  {
    id: 'game-feel-corner-correction',
    name: 'Corner correction',
    meaning: 'Nudging the player past a ceiling corner they barely clip.',
  },
  {
    id: 'game-feel-ledge-forgiveness',
    name: 'Ledge snap / ledge forgiveness',
    meaning: 'Pull a character onto a nearby ledge after a near miss.',
  },
  {
    id: 'game-feel-step-up-step-offset',
    name: 'Step-up / step offset',
    meaning: 'Walking up small steps without having to jump.',
  },
  {
    id: 'game-feel-slope-handling',
    name: 'Slope handling',
    meaning: 'Set which slopes players can climb and when they start to slide.',
  },
  {
    id: 'game-feel-momentum-preservation',
    name: 'Momentum preservation',
    meaning: 'Carrying speed through jumps, slides and transitions.',
  },
  {
    name: 'Rigid body vs character body',
    meaning:
      'Physics drives a rigid body. Code usually directs a character body.',
  },
  {
    name: 'Collision detection / colliders',
    meaning: 'A collider defines a physical boundary.',
  },
  {
    name: 'Triggers, layers and masks',
    meaning:
      'Triggers detect overlap. Layers and masks control which objects interact.',
  },
  {
    name: 'Raycast',
    meaning:
      'Trace a line to find what it hits, like a wall blocking a guard’s view.',
  },
  {
    name: 'Tunnelling / continuous collision detection',
    meaning:
      'Check the path between frames so fast objects can’t skip through thin walls.',
  },
];
