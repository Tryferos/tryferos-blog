import { textureAndPrintUseCases } from '@/data/vocabulary/illustration.use-cases';
import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const textureAndPrintTerms: Term[] = [
  {
    name: 'Grain / noise texture',
    meaning:
      'Fine, irregular speckles give a smooth surface the texture of paper or film.',
    example: showcaseExample('grain-noise-texture', textureAndPrintUseCases),
  },
  {
    name: 'Risograph',
    meaning:
      'A few grainy ink colours print in separate passes, often leaving slightly misaligned edges.',
    example: showcaseExample('risograph', textureAndPrintUseCases),
  },
  {
    name: 'Halftone',
    meaning:
      'A regular pattern of dots creates tones. Larger or more closely spaced dots make an area look darker.',
    example: showcaseExample('halftone', textureAndPrintUseCases),
  },
  {
    name: 'Screen print',
    meaning:
      'Ink passes through a mesh stencil one colour at a time, leaving bold shapes that can overlap.',
    example: showcaseExample('screen-print', textureAndPrintUseCases),
  },
  {
    name: 'Linocut / woodcut',
    meaning:
      'Carved lines stay the colour of the paper while the raised parts of the block print in ink.',
    example: showcaseExample('linocut-woodcut', textureAndPrintUseCases),
  },
  {
    name: 'Paper cut / collage',
    meaning:
      'Cut paper shapes overlap, with small shadows showing which pieces sit on top.',
    example: showcaseExample('paper-cut-collage', textureAndPrintUseCases),
  },
];
