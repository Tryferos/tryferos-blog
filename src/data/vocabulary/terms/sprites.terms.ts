import type { Term } from '@/types/vocabulary.types';

export const spritesTerms: Term[] = [
  {
    name: 'Sprite sheet / flipbook',
    meaning:
      'A sprite is a 2D image used in play. Store poses in a sheet and cycle through frames to animate a walk.',
  },
  {
    name: 'Sprite timing / frame holds',
    meaning:
      'Set how long each pose stays on screen. Hold the wind-up longer than the strike, regardless of how often the game redraws.',
  },
  {
    name: 'Texture atlas',
    meaning:
      'A sprite atlas packs separate images into one texture. Use coordinates to select a region and leave padding to prevent neighbouring colours bleeding in.',
  },
  {
    name: 'Tileset vs tilemap',
    meaning:
      'A tileset contains reusable pieces. A tilemap places them on a grid to build a level, with optional collision per tile.',
  },
  {
    name: 'Parallax scrolling',
    meaning:
      'Scroll distant hills at a fraction of the foreground speed so flat layers appear to have depth.',
  },
  {
    name: 'Pixel-perfect scaling / nearest neighbour',
    meaning:
      'Scale artwork in whole multiples with nearest-neighbour filtering. Use pixel snapping to keep the camera aligned to the grid.',
  },
  {
    name: '2.5D / billboards',
    meaning:
      'Mix flat art and depth, like a sprite in a 3D room. A billboard rotates to face the camera.',
  },
  {
    name: 'Depth sorting / Y-sort',
    meaning:
      'Draw overlapping sprites in an order based on their foot positions so a player can pass behind a tree.',
  },
  {
    name: 'Outline shader',
    meaning:
      'Trace important silhouettes with a contrasting stroke. Check that enemies stay visible at gameplay distance.',
  },
];
