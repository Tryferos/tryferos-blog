import type { Term } from '@/types/vocabulary.types';

export const qualityTerms: Term[] = [
  {
    id: 'camera-temporal-stability-flicker',
    aliases: ['camera-image-stability'],
    name: 'Image stability / temporal stability',
    meaning:
      'Watch a slow camera pan for shimmer, crawl, flicker or popping between frames, even if a still image looks clean.',
  },
  {
    id: 'camera-taa-temporal-anti-aliasing',
    name: 'TAA (temporal anti-aliasing)',
    meaning:
      'Combine current samples with reprojected details from earlier frames. Reject history where the scene has changed.',
  },
  {
    id: 'camera-taau-temporal-upscaling',
    name: 'TAAU / temporal upscaling',
    meaning:
      'Temporal upscaling uses earlier frames to reconstruct a higher-resolution image from a smaller render. Compare detail in motion as well as at rest.',
  },
  {
    id: 'camera-msaa-fxaa-smaa',
    name: 'MSAA, FXAA and SMAA',
    meaning:
      'MSAA tests coverage at several points per pixel. FXAA and SMAA detect and smooth edges in the image, with some SMAA variants adding more samples.',
  },
  {
    id: 'camera-ghosting',
    name: 'Ghosting',
    meaning:
      'Stale image history can leave a silhouette behind a moving object. Compare it with intentional motion blur.',
  },
  {
    id: 'camera-disocclusion',
    name: 'Disocclusion',
    meaning:
      'A moving object uncovers a surface with no reliable history at that pixel, like scenery appearing behind a fence.',
  },
  {
    id: 'camera-motion-vectors',
    name: 'Motion vectors',
    meaning:
      'Vectors connect screen positions of a surface between frames for effects such as blur and temporal reconstruction.',
  },
  {
    id: 'camera-specular-aliasing',
    name: 'Specular aliasing',
    meaning:
      'Small bright highlights flicker as the camera moves, even when the object’s outline looks smooth.',
  },
  {
    id: 'camera-mip-mapping',
    name: 'Mip mapping',
    meaning:
      'Select a prefiltered texture level based on how much texture each pixel covers, including surfaces seen at a steep angle.',
  },
  {
    id: 'camera-anisotropic-filtering',
    name: 'Anisotropic filtering',
    meaning:
      'Keep a texture sharp when viewed at a grazing angle, like road markings stretching towards the horizon.',
  },
  {
    id: 'camera-blue-noise-dithering',
    name: 'Dithering and blue noise',
    meaning:
      'Dithering trades visible bands for finer variation. Blue noise is one pattern that spreads that variation without obvious clumps.',
  },
];
