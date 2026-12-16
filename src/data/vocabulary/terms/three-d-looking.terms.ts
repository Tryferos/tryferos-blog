import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const threeDLookingTerms: Term[] = [
  {
    name: 'Claymorphism',
    meaning:
      'Rounded shapes with soft highlights and shadows that make them look like puffed-up clay.',
    example: showcaseExample('claymorphism', [
      { slug: 'podium-achievement', label: 'Podium achievement' },
      { slug: 'avatar-selection', label: 'Avatar picker' },
    ]),
  },
  {
    name: 'Low-poly',
    meaning:
      'Flat polygon faces catch the light at different angles, giving the surface a faceted look.',
    example: showcaseExample('low-poly', [
      { slug: 'trail-discovery', label: 'Trail discovery' },
      { slug: 'custom-avatar', label: 'Avatar customisation' },
    ]),
  },
  {
    name: 'Voxel',
    meaning: 'Tiny cubes stacked in three dimensions, like pixels with depth.',
    example: showcaseExample('voxel', [
      { slug: 'building-game-unlock', label: 'Building game unlock' },
      { slug: 'daily-reward', label: 'Daily login gift' },
    ]),
  },
  {
    name: 'Pixel art',
    meaning:
      'Pictures drawn one square at a time, with stepped edges like retro game sprites.',
    example: showcaseExample('pixel-art', [
      { slug: 'extra-life-reward', label: 'Extra life reward' },
      { slug: 'avatar-selection', label: 'Player selection' },
    ]),
  },
  {
    name: 'Isometric 3D',
    meaning:
      'A view from above where the three axes are equally spaced and parallel edges stay parallel.',
    example: showcaseExample('isometric-3d', [
      {
        slug: 'cloud-hosting-landing-page',
        label: 'Cloud hosting landing page',
      },
      { slug: 'category-icons', label: 'Category navigation' },
    ]),
  },
  {
    name: 'Toy-like 3D',
    meaning:
      'Chunky proportions, simple details and a smooth finish that make objects look like collectible toys.',
    example: showcaseExample('toy-like-3d', [
      { slug: 'companion-selection', label: 'Companion selection' },
      { slug: 'custom-avatar', label: 'Avatar editor' },
    ]),
  },
  {
    name: 'Inflated 3D',
    meaning:
      'Forms that bulge like air-filled balloons, with taut surfaces and pinched seams.',
    example: showcaseExample('inflated-3d', [
      { slug: 'review-prompt', label: 'Review prompt' },
      { slug: 'paywall', label: 'Premium upgrade' },
    ]),
  },
  {
    name: 'Cel shading',
    meaning:
      'Hard-edged bands of light and shadow give a solid form a cartoon look.',
    example: showcaseExample('cel-shading', [
      { slug: 'game-power-up', label: 'Game power-up' },
      { slug: 'achievements', label: 'Achievement gallery' },
    ]),
  },
];
