import type { Term } from '@/types/vocabulary.types';

export const accessTerms: Term[] = [
  {
    id: 'interface-accessibility-remapping-subtitles-colour-blind-modes-motion-comfort',
    name: 'Remappable controls and input glyphs',
    meaning:
      'Let players change controls and show the new bindings in every prompt.',
  },
  {
    name: 'Hold vs toggle',
    meaning: 'Hold to stay in a mode, or press once to switch it on or off.',
  },
  {
    name: 'Subtitles and captions',
    meaning:
      'Subtitles show speech. Captions also describe sounds like footsteps.',
  },
  {
    id: 'interface-readable-text-at-distance-legibility',
    name: 'Text size and couch legibility',
    meaning: 'Let players resize text so they can read it from the sofa.',
  },
  {
    name: 'Colour-blind modes and redundant cues',
    meaning:
      'Pair colours with shapes or labels so players can tell signals apart.',
  },
  {
    name: 'Motion comfort',
    meaning:
      'Offer independent controls for shake, head bob, motion blur and field of view.',
  },
  {
    name: 'Flash reduction',
    meaning: 'Replace full-screen flashes with local outlines or sound cues.',
  },
  {
    name: 'Assist modes and difficulty options',
    meaning: 'Let players adjust speed, damage or timing separately.',
  },
];
