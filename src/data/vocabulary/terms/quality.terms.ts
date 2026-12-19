import type { Term } from '@/types/vocabulary.types';

export const qualityTerms: Term[] = [
  {
    id: 'camera-temporal-stability-flicker',
    aliases: ['camera-image-stability'],
    name: 'Image stability / temporal stability',
    meaning:
      'Check for shimmer, flicker or sudden detail changes as the camera moves.',
  },
  {
    id: 'camera-taa-temporal-anti-aliasing',
    name: 'TAA (temporal anti-aliasing)',
    meaning:
      'Combine current samples with reprojected details from earlier frames.',
  },
  {
    id: 'camera-taau-temporal-upscaling',
    name: 'TAAU / temporal upscaling',
    meaning:
      'Use past frames to rebuild a sharper image from a smaller render.',
  },
  {
    id: 'camera-msaa-fxaa-smaa',
    name: 'MSAA, FXAA and SMAA',
    meaning:
      'MSAA samples geometry edges. FXAA and SMAA smooth edges in the rendered image.',
  },
  {
    id: 'camera-ghosting',
    name: 'Ghosting',
    meaning:
      'Stale image history can leave a silhouette behind a moving object.',
  },
  {
    id: 'camera-disocclusion',
    name: 'Disocclusion',
    meaning: 'Motion reveals a surface that was hidden in the previous frame.',
  },
  {
    id: 'camera-motion-vectors',
    name: 'Motion vectors',
    meaning:
      'Show how far and in which direction a surface moved between frames.',
  },
  {
    id: 'camera-specular-aliasing',
    name: 'Specular aliasing',
    meaning: 'Small reflections sparkle or flicker as the camera moves.',
  },
  {
    id: 'camera-mip-mapping',
    name: 'Mip mapping',
    meaning:
      'Choose a smaller, prefiltered texture when a surface covers fewer pixels.',
  },
  {
    id: 'camera-anisotropic-filtering',
    name: 'Anisotropic filtering',
    meaning:
      'Keep textures sharp at shallow angles, like road markings in the distance.',
  },
  {
    id: 'camera-blue-noise-dithering',
    name: 'Dithering and blue noise',
    meaning:
      'Add controlled noise to hide colour bands. Blue noise avoids visible clumps.',
  },
];
