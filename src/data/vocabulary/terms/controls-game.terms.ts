import type { Term } from '@/types/vocabulary.types';

export const controlsGameTerms: Term[] = [
  {
    name: 'Eight-way movement / twin-stick controls',
    meaning:
      'Move in eight directions and use a second stick to aim independently.',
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
      'Remember a press briefly and consume it at the next valid moment.',
  },
  {
    id: 'game-feel-jump-buffering',
    name: 'Jump buffering',
    meaning: 'Press jump shortly before landing to jump on touchdown.',
    related: { section: 'game', id: 'game-feel-coyote-time' },
  },
  {
    id: 'game-feel-input-dead-zones-response-curves',
    name: 'Stick dead zone vs response curve',
    meaning:
      'A dead zone ignores small inputs. A response curve maps stick travel to output.',
  },
  {
    id: 'game-feel-turn-rate-sensitivity-curves',
    name: 'Turn rate vs sensitivity',
    meaning:
      'Turn rate is how fast you rotate. Sensitivity sets how input affects rotation.',
  },
  {
    id: 'game-feel-aim-assist-magnetism',
    name: 'Aim assist / magnetism',
    meaning: 'Slow the aim near a target or nudge shots towards it.',
  },
  {
    id: 'game-feel-haptics-rumble',
    name: 'Haptics / rumble',
    meaning: 'Rumble is one kind of touch feedback.',
  },
  {
    id: 'game-feel-adaptive-triggers',
    name: 'Adaptive triggers',
    meaning:
      'Supported controllers can vary trigger resistance, like tension on a bow.',
  },
];
