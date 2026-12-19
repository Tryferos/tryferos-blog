import type { Term } from '@/types/vocabulary.types';

export const cameraTerms: Term[] = [
  {
    id: 'camera-tone-mapping-aces-agx',
    name: 'Tone mapping, ACES and AgX',
    meaning:
      'ACES and AgX map a wide range of scene brightness to what a display can show.',
  },
  {
    id: 'camera-exposure-eye-adaptation',
    name: 'Exposure vs eye adaptation',
    meaning:
      'Exposure sets image brightness. Eye adaptation adjusts it over time.',
  },
  {
    id: 'camera-colour-grading-lut',
    name: 'Colour grading and LUTs',
    meaning: 'Adjust colours for a look, then use a lookup table to repeat it.',
  },
  {
    name: 'White balance',
    meaning:
      'Adjust colour temperature and tint to neutralise a cast or keep a deliberate mood.',
  },
  {
    id: 'camera-physical-camera-aperture-shutter-iso',
    name: 'Physical camera / aperture, shutter and ISO',
    meaning:
      'Aperture controls light and focus depth, shutter time affects blur and ISO sets gain.',
  },
  {
    id: 'camera-depth-of-field-bokeh',
    name: 'Depth of field and bokeh',
    meaning:
      'Depth of field sets what looks sharp. Bokeh describes the look of the blur.',
  },
  {
    name: 'Motion blur',
    meaning: 'Smear motion over a simulated shutter interval.',
  },
  {
    id: 'camera-bloom-glare',
    name: 'Bloom and glare',
    meaning:
      'Bloom adds a halo to bright areas. Glare can also add streaks or starbursts.',
  },
  {
    name: 'Lens flare',
    meaning: 'Light artefacts from bright sources bouncing inside the lens.',
  },
  {
    name: 'Chromatic aberration',
    meaning:
      'Colour fringes near high-contrast edges mimic a lens splitting wavelengths.',
  },
  { name: 'Vignetting', meaning: 'Darkening toward the edges of the frame.' },
  {
    id: 'camera-film-grain-sensor-noise',
    name: 'Film grain vs sensor noise',
    meaning:
      'Film grain comes from film texture. Sensor noise comes from digital capture.',
  },
  {
    name: 'Lens distortion',
    meaning: 'Straight lines bowing near the edges of a wide lens.',
  },
  {
    name: 'Halation',
    meaning:
      'A warm glow around bright edges mimics light reflecting inside film.',
  },
];
