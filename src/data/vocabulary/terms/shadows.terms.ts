import type { Term } from '@/types/vocabulary.types';

export const shadowsTerms: Term[] = [
  {
    name: 'Blob shadow',
    meaning: 'A simple shadow under a character shows where a jump will land.',
  },
  {
    name: 'Shadow maps',
    meaning: 'Rendering depth from the light’s view to test what’s in shadow.',
  },
  {
    name: 'Cascaded shadow maps',
    meaning: 'Divide camera depth into ranges for a directional light.',
  },
  {
    name: 'Ray-traced shadows',
    meaning: 'Trace visibility towards a light.',
  },
  {
    id: 'shadows-pcf-pcss-soft-shadows',
    name: 'PCF vs PCSS soft shadows',
    meaning:
      'PCF filters shadow edges. PCSS varies softness with the distance from the blocker.',
  },
  {
    name: 'Contact shadows',
    meaning: 'Small shadows ground objects where they meet.',
  },
  {
    id: 'shadows-shadow-bias-acne-peter-panning',
    name: 'Shadow bias, acne and peter-panning',
    meaning:
      'Too little bias causes dark speckles. Too much detaches shadows from objects.',
  },
  {
    name: 'Ambient occlusion (SSAO / GTAO / RTAO)',
    meaning: 'Estimate how much nearby geometry blocks ambient light.',
  },
  {
    name: 'Specular occlusion',
    meaning:
      'Dimming reflections in crevices where the environment would be blocked.',
  },
];
