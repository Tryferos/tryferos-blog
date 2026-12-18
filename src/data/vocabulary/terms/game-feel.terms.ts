import type { Term } from '@/types/vocabulary.types';

export const gameFeelTerms: Term[] = [
  {
    name: 'Juice',
    meaning:
      'Extra feedback that gives an action character. Add a quick bounce, a spark and a chime when a player collects a gem.',
  },
  {
    id: 'game-feel-feedback-layering-sound-visual-haptic',
    name: 'Feedback layering',
    meaning:
      'Coordinate sound, visuals and touch on one event. Keep a hit readable with sound or vibration switched off.',
  },
  {
    id: 'game-feel-impact-frame',
    name: 'Impact frame vs hit flash',
    meaning:
      'An impact frame briefly stylises the scene at contact. A hit flash highlights the target. Offer a low-flash alternative.',
  },
  {
    name: 'Screen shake / trauma',
    meaning:
      'Trauma is a decaying shake value. Squaring a value from zero to one softens small hits. Let players reduce shake to zero.',
  },
  {
    name: 'Weight / heft',
    meaning:
      'Acceleration, landing pose, sound and recovery combine to suggest mass. A heavy character can still respond to input immediately.',
  },
  {
    name: 'Time scale / slow motion',
    meaning:
      'Change how quickly simulation time passes. Slow the last impact while keeping menus and input responsive.',
  },
  {
    name: 'Particles, emitters and trails',
    meaning:
      'An emitter releases short-lived effects such as sparks. A trail records a moving object’s recent path, like a sword arc.',
  },
];
