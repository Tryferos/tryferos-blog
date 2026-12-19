import type { Term } from '@/types/vocabulary.types';

export const spritesTerms: Term[] = [
  {
    name: 'Sprite sheet / flipbook',
    meaning:
      'A sprite sheet packs images together. A flipbook plays them in sequence.',
  },
  {
    name: 'Sprite timing / frame holds',
    meaning: 'Set how long each pose stays on screen.',
  },
  {
    name: 'Texture atlas',
    meaning: 'A sprite atlas packs separate images into one texture.',
  },
  {
    name: 'Tileset vs tilemap',
    meaning:
      'A tileset supplies reusable pieces. A tilemap places them in the world.',
  },
  {
    name: 'Parallax scrolling',
    meaning:
      'Move distant layers more slowly than nearby ones to suggest depth.',
  },
  {
    name: 'Pixel-perfect scaling / nearest neighbour',
    meaning:
      'Scale artwork in whole multiples with nearest-neighbour filtering.',
  },
  {
    name: '2.5D / billboards',
    meaning:
      'Mix flat art and depth, like a sprite in a 3D room. A billboard rotates to face the camera.',
  },
  {
    name: 'Depth sorting / Y-sort',
    meaning:
      'Draw sprites by foot position so characters can walk behind objects.',
  },
  {
    name: 'Outline shader',
    meaning: 'Trace important silhouettes with a contrasting stroke.',
  },
];
