import type { Term } from '@/types/vocabulary.types';

export const imagesTerms: Term[] = [
  {
    id: 'polish-image-aspect-ratios-placeholders',
    name: 'Image aspect ratio vs placeholder',
    meaning:
      'An aspect ratio reserves width relative to height. A placeholder fills the space with a colour or preview while the image loads.',
  },
  {
    name: 'Object fit / cover vs contain',
    meaning:
      'Cover fills the frame and can crop the image. Contain keeps the whole image visible and may leave space around it.',
  },
  {
    name: 'Focal point / object position',
    meaning:
      'Choose which part stays in view during a crop, such as a face near the upper third of a portrait.',
  },
];
