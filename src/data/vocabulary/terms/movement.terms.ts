import type { Term } from '@/types/vocabulary.types';

export const movementTerms: Term[] = [
  {
    id: 'game-feel-acceleration-curves',
    name: 'Acceleration curves',
    meaning:
      'How velocity builds after a movement input. Compare a runner reaching full speed instantly with a vehicle that takes time.',
  },
  {
    id: 'game-feel-deceleration-friction-curves',
    name: 'Braking, friction and deceleration',
    meaning:
      'Set how far a character coasts after release, how slippery each surface feels and how hard reversing direction brakes.',
  },
  {
    name: 'Sprint, dash and dodge',
    meaning:
      'Sprint sustains a faster pace. A dash gives a short burst. A dodge evades danger and may include invulnerability.',
  },
  {
    name: 'Wall jump / wall slide',
    meaning:
      'Slow a fall against a wall and push away from it on jump. Set the angle and when steering returns.',
  },
  {
    id: 'game-feel-coyote-time',
    name: 'Coyote time',
    meaning:
      'A brief window to jump after leaving a ledge. Try allowing a press up to 100 ms late.',
    related: { section: 'game', id: 'game-feel-jump-buffering' },
  },
  {
    id: 'game-feel-air-control',
    name: 'Air control',
    meaning: 'How much a player can steer while airborne.',
  },
  {
    name: 'Gravity and terminal velocity',
    meaning:
      'Gravity accelerates a falling character. Terminal velocity caps the fall speed so a long drop still leaves time to react.',
  },
  {
    id: 'game-feel-variable-jump-height',
    name: 'Variable jump height',
    meaning: 'Releasing jump early cuts the jump short.',
  },
  {
    id: 'game-feel-apex-hang-gravity-modulation',
    name: 'Apex hang / fall gravity',
    meaning:
      'Reduce gravity near the top of a jump to extend airtime. Increase downward gravity separately for a faster landing.',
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
    meaning:
      'Pull a character onto a nearby ledge after a near miss. Set the horizontal reach and allowed height difference.',
  },
  {
    id: 'game-feel-step-up-step-offset',
    name: 'Step-up / step offset',
    meaning: 'Walking up small steps without having to jump.',
  },
  {
    id: 'game-feel-slope-handling',
    name: 'Slope handling',
    meaning:
      'Define the steepest walkable slope, whether speed changes uphill and when the character starts sliding.',
  },
  {
    id: 'game-feel-momentum-preservation',
    name: 'Momentum preservation',
    meaning: 'Carrying speed through jumps, slides and transitions.',
  },
  {
    name: 'Rigid body vs character body',
    meaning:
      'For a crate, let forces and collisions move a rigid body. For a character, script movement and use collision results to steer it.',
  },
  {
    name: 'Collision detection / colliders',
    meaning:
      'A collider defines a physical boundary. Test circles for round objects or axis-aligned bounding boxes (AABBs) for simple rectangular shapes.',
  },
  {
    name: 'Triggers, layers and masks',
    meaning:
      'A trigger detects entry without blocking movement. Layers identify objects and a mask selects which layers to detect.',
  },
  {
    name: 'Raycast',
    meaning:
      'Trace a line through the scene to find intersections, such as the first wall between a guard and a player.',
  },
  {
    name: 'Tunnelling / continuous collision detection',
    meaning:
      'A fast ball can skip through a thin wall between steps. Continuous detection checks along its path to catch missed contacts.',
  },
];
