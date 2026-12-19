import type { Term } from '@/types/vocabulary.types';

export const imagesTerms: Term[] = [
  {
    id: 'polish-image-aspect-ratios-placeholders',
    name: 'Image aspect ratio vs placeholder',
    meaning:
      'Aspect ratio sets the shape. A placeholder reserves space while the image loads.',
  },
  {
    name: 'Object fit / cover vs contain',
    meaning:
      'Cover fills the box and may crop. Contain keeps the whole image visible.',
  },
  {
    name: 'Focal point / object position',
    meaning: 'Choose which part of an image stays visible when cropped.',
  },
];
