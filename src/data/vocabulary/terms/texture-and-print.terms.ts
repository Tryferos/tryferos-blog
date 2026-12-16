import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const textureAndPrintTerms: Term[] = [
  {
    name: 'Grain / noise texture',
    meaning:
      'Fine, irregular speckles give a smooth surface the texture of paper or film.',
    example: showcaseExample('grain-noise-texture', [
      { slug: 'travel-editorial', label: 'Travel editorial' },
      { slug: 'playlist-artwork', label: 'Playlist artwork' },
    ]),
  },
  {
    name: 'Risograph',
    meaning:
      'A few grainy ink colours print in separate passes, often leaving slightly misaligned edges.',
    example: showcaseExample('risograph', [
      { slug: 'concert-ticketing', label: 'Concert ticketing' },
      { slug: 'independent-record-shop', label: 'Independent record shop' },
    ]),
  },
  {
    name: 'Halftone',
    meaning:
      'A regular pattern of dots creates tones. Larger or more closely spaced dots make an area look darker.',
    example: showcaseExample('halftone', [
      { slug: 'music-player', label: 'Music player' },
      { slug: 'comic-book-reader', label: 'Comic book reader' },
    ]),
  },
  {
    name: 'Screen print',
    meaning:
      'Ink passes through a mesh stencil one colour at a time, leaving bold shapes that can overlap.',
    example: showcaseExample('screen-print', [
      { slug: 'print-shop-product-page', label: 'Print shop product page' },
      { slug: 'festival-programme', label: 'Festival programme' },
    ]),
  },
  {
    name: 'Linocut / woodcut',
    meaning:
      'Carved lines stay the colour of the paper while the raised parts of the block print in ink.',
    example: showcaseExample('linocut-woodcut', [
      { slug: 'outdoor-magazine', label: 'Outdoor magazine' },
      { slug: 'album-release-page', label: 'Album release page' },
    ]),
  },
  {
    name: 'Paper cut / collage',
    meaning:
      'Cut paper shapes overlap, with small shadows showing which pieces sit on top.',
    example: showcaseExample('paper-cut-collage', [
      { slug: 'story-collection', label: 'Story collection' },
      { slug: 'creative-workshop', label: 'Creative workshop' },
    ]),
  },
];
