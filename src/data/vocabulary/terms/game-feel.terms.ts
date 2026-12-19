import type { Term } from '@/types/vocabulary.types';

export const gameFeelTerms: Term[] = [
  {
    name: 'Juice',
    meaning: 'Extra feedback that gives an action character.',
  },
  {
    id: 'game-feel-feedback-layering-sound-visual-haptic',
    name: 'Feedback layering',
    meaning: 'Coordinate sound, visuals and touch on one event.',
  },
  {
    id: 'game-feel-impact-frame',
    name: 'Impact frame vs hit flash',
    meaning:
      'An impact frame accents contact. A hit flash highlights the target.',
  },
  {
    name: 'Screen shake / trauma',
    meaning: 'Add shake on impact and let it fade as the trauma value drops.',
  },
  {
    name: 'Weight / heft',
    meaning:
      'Acceleration, landing pose, sound and recovery combine to suggest mass.',
  },
  {
    name: 'Time scale / slow motion',
    meaning: 'Change how quickly simulation time passes.',
  },
  {
    name: 'Particles, emitters and trails',
    meaning: 'Emitters release particles. Trails trace a moving object’s path.',
  },
];
