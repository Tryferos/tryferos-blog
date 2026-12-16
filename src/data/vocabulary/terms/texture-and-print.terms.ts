import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const textureAndPrintTerms: Term[] = [
  {
    name: 'Grain / noise texture',
    meaning:
      'Fine, irregular speckles give a smooth surface the texture of paper or film.',
    example: showcaseExample('grain-noise-texture', [
      { slug: 'art-print', label: 'Speckled mountain sky' },
      { slug: 'book-cover', label: 'Grain across the night sea' },
    ]),
  },
  {
    name: 'Risograph',
    meaning:
      'A few grainy ink colours print in separate passes, often leaving slightly misaligned edges.',
    example: showcaseExample('risograph', [
      { slug: 'festival-poster', label: 'Overlapping pink and blue inks' },
      { slug: 'postcard', label: 'Layered inks on a coastal village' },
    ]),
  },
  {
    name: 'Halftone',
    meaning:
      'A regular pattern of dots creates tones. Larger or more closely spaced dots make an area look darker.',
    example: showcaseExample('halftone', [
      { slug: 'album-art', label: 'Dots across a wing' },
      { slug: 'coffee-packaging', label: 'Dotted sunrise' },
    ]),
  },
  {
    name: 'Screen print',
    meaning:
      'Ink passes through a mesh stencil one colour at a time, leaving bold shapes that can overlap.',
    example: showcaseExample('screen-print', [
      { slug: 'coffee-packaging', label: 'Bands of farmland' },
      { slug: 'festival-poster', label: 'Bold saxophone silhouette' },
    ]),
  },
  {
    name: 'Linocut / woodcut',
    meaning:
      'Carved lines stay the colour of the paper while the raised parts of the block print in ink.',
    example: showcaseExample('linocut-woodcut', [
      { slug: 'postcard', label: 'Carved hillside shadows' },
      { slug: 'art-print', label: 'Hatched mountain ridges' },
    ]),
  },
  {
    name: 'Paper cut / collage',
    meaning:
      'Cut paper shapes overlap, with small shadows showing which pieces sit on top.',
    example: showcaseExample('paper-cut-collage', [
      { slug: 'book-cover', label: 'Sails over layered waves' },
      { slug: 'album-art', label: 'Overlapping paper wings' },
    ]),
  },
];
