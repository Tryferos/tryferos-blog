import type { Term } from '@/types/vocabulary.types';

export const cameraTerms: Term[] = [
  {
    name: 'Tone mapping (ACES / AgX)',
    meaning: 'Compressing HDR brightness into the range a display can show.',
  },
  {
    name: 'Exposure / eye adaptation',
    meaning:
      'Adjusting brightness over time as the camera moves between dark and bright areas.',
  },
  {
    name: 'Colour grading / LUT',
    meaning: 'Restyling an image’s colours, often through a lookup table.',
  },
  {
    name: 'White balance',
    meaning: 'Correcting colour casts from the light source’s temperature.',
  },
  {
    name: 'Physical camera (aperture, shutter, ISO)',
    meaning:
      'Camera settings modelled on a real camera to control exposure, blur and noise.',
  },
  {
    name: 'Depth of field / bokeh',
    meaning:
      'Blurring things outside the focus distance, with soft light discs.',
  },
  {
    name: 'Motion blur',
    meaning: 'Smearing moving things across the shutter time.',
  },
  {
    name: 'Bloom / glare',
    meaning: 'Bright areas bleeding light into their surroundings.',
  },
  {
    name: 'Lens flare',
    meaning: 'Light artefacts from bright sources bouncing inside the lens.',
  },
  {
    name: 'Chromatic aberration',
    meaning: 'Colour fringes at edges where a lens splits wavelengths.',
  },
  {
    name: 'Vignetting',
    meaning: 'Darkening toward the edges of the frame.',
  },
  {
    name: 'Film grain / sensor noise',
    meaning: 'Fine random speckle that adds texture or mimics a camera.',
  },
  {
    name: 'Lens distortion',
    meaning: 'Straight lines bowing near the edges of a wide lens.',
  },
  {
    name: 'Halation',
    meaning: 'A warm glow around bright edges, from light scattering in film.',
  },
  {
    name: 'Image stability',
    meaning:
      'Keeping the image free of shimmer, crawl and flicker when the camera moves.',
  },
  {
    name: 'TAA (temporal anti-aliasing)',
    meaning:
      'Smoothing edges by blending jittered samples from previous frames.',
  },
  {
    name: 'TAAU / temporal upscaling',
    meaning:
      'Using past frames to reconstruct a higher resolution than was rendered.',
  },
  {
    name: 'MSAA / FXAA / SMAA',
    meaning:
      'Anti-aliasing by extra samples per pixel, or by smoothing edges after rendering.',
  },
  {
    name: 'Ghosting',
    meaning: 'Trails left behind moving objects by temporal techniques.',
  },
  {
    name: 'Disocclusion',
    meaning:
      'Newly revealed pixels with no history, which temporal effects must handle.',
  },
  {
    name: 'Motion vectors',
    meaning:
      'Per-pixel screen motion since the last frame, used by temporal effects.',
  },
  {
    name: 'Denoising (SVGF / a-trous)',
    meaning: 'Filtering noisy ray-traced results into a clean image.',
  },
  {
    name: 'Specular aliasing',
    meaning: 'Sparkling, flickering highlights on small shiny details.',
  },
  {
    name: 'Mip mapping',
    meaning: 'Pre-shrunk texture levels used for distant surfaces.',
  },
  {
    name: 'Anisotropic filtering',
    meaning: 'Sharper textures on surfaces seen at steep angles.',
  },
  {
    name: 'Temporal stability / flicker',
    meaning: 'Pixels holding steady across frames instead of popping.',
  },
  {
    name: 'Blue noise / dithering',
    meaning: 'Evenly spread noise that hides banding without visible clumps.',
  },
];
