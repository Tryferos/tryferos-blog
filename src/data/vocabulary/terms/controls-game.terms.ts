import type { Term } from '@/types/vocabulary.types';

export const controlsGameTerms: Term[] = [
  {
    name: 'Eight-way movement / twin-stick controls',
    meaning:
      'Move in eight directions at equal speed, including diagonals. In twin-stick play, a second stick aims independently.',
  },
  {
    name: 'Click-to-move',
    meaning:
      'Choose a destination with a pointer or tap. Show the planned route and flag unreachable ground.',
  },
  {
    name: 'Input actions and bindings',
    meaning:
      'An action names the intent, like Jump. A binding maps a key, button or touch gesture to it.',
  },
  {
    id: 'game-feel-input-buffering',
    name: 'Input buffering',
    meaning:
      'Remember a press briefly and consume it at the next valid moment. Discard it when the buffer expires.',
  },
  {
    id: 'game-feel-jump-buffering',
    name: 'Jump buffering',
    meaning:
      'Press jump shortly before landing to jump on touchdown. Set how long the early press stays valid.',
    related: { section: 'game', id: 'game-feel-coyote-time' },
  },
  {
    id: 'game-feel-input-dead-zones-response-curves',
    name: 'Stick dead zone vs response curve',
    meaning:
      'Ignore slight drift around neutral, then map the remaining travel to output. A gentle initial curve helps fine aiming.',
  },
  {
    id: 'game-feel-turn-rate-sensitivity-curves',
    name: 'Turn rate vs sensitivity',
    meaning:
      'A stick can control degrees per second at full tilt. Mouse sensitivity sets rotation per distance moved.',
  },
  {
    id: 'game-feel-aim-assist-magnetism',
    name: 'Aim assist / magnetism',
    meaning:
      'Aim friction slows the reticle over a target. Reticle assistance nudges the view. Bullet magnetism adjusts the shot itself.',
  },
  {
    id: 'game-feel-haptics-rumble',
    name: 'Haptics / rumble',
    meaning:
      'Rumble is one kind of touch feedback. Try a short pulse for a pickup and a longer vibration for heavy impact.',
  },
  {
    id: 'game-feel-adaptive-triggers',
    name: 'Adaptive triggers',
    meaning:
      'Supported controllers can vary trigger resistance, like tension on a bow. Keep the action usable without resistance.',
  },
];
