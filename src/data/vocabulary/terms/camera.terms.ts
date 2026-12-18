import type { Term } from '@/types/vocabulary.types';

export const cameraTerms: Term[] = [
  {
    id: 'camera-tone-mapping-aces-agx',
    name: 'Tone mapping, ACES and AgX',
    meaning:
      'Fit a scene’s brightness range to a display. ACES and AgX also shape how colours appear as highlights get brighter.',
  },
  {
    id: 'camera-exposure-eye-adaptation',
    name: 'Exposure vs eye adaptation',
    meaning:
      'Exposure controls image brightness. Automatic adaptation changes exposure over time as the view moves between sunlight and shade.',
  },
  {
    id: 'camera-colour-grading-lut',
    name: 'Colour grading and LUTs',
    meaning:
      'Grade colours to set a mood, such as cool shadows and warm highlights. A lookup table stores a colour transformation.',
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
      'Aperture affects light and focus depth, shutter duration affects exposure and motion blur, and ISO affects brightness. Virtual cameras can simulate these independently.',
  },
  {
    id: 'camera-depth-of-field-bokeh',
    name: 'Depth of field and bokeh',
    meaning:
      'Depth of field is the range that appears sharp. Bokeh is the character of out-of-focus detail, especially bright highlights.',
  },
  {
    name: 'Motion blur',
    meaning:
      'Smear motion over a simulated shutter interval. Let players adjust camera blur separately from moving-object blur.',
  },
  {
    id: 'camera-bloom-glare',
    name: 'Bloom and glare',
    meaning:
      'Bloom spreads brightness around intense highlights. Glare also includes effects such as streaks from bright sources.',
  },
  {
    name: 'Lens flare',
    meaning: 'Light artefacts from bright sources bouncing inside the lens.',
  },
  {
    name: 'Chromatic aberration',
    meaning:
      'Colour fringes near high-contrast edges mimic a lens splitting wavelengths. Allow the effect to be turned off.',
  },
  { name: 'Vignetting', meaning: 'Darkening toward the edges of the frame.' },
  {
    id: 'camera-film-grain-sensor-noise',
    name: 'Film grain vs sensor noise',
    meaning:
      'Film grain mimics the texture of photographic film. Sensor noise imitates electronic variation, often more noticeable in dark areas.',
  },
  {
    name: 'Lens distortion',
    meaning: 'Straight lines bowing near the edges of a wide lens.',
  },
  {
    name: 'Halation',
    meaning:
      'A warm halo around bright edges mimics light reflected back through layers of film.',
  },
];
