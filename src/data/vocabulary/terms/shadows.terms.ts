import type { Term } from '@/types/vocabulary.types';

export const shadowsTerms: Term[] = [
  {
    name: 'Blob shadow',
    meaning:
      'A simple dark shape beneath a character suggests where a jump will land without rendering a detailed shadow.',
  },
  {
    name: 'Shadow maps',
    meaning: 'Rendering depth from the light’s view to test what’s in shadow.',
  },
  {
    name: 'Cascaded shadow maps',
    meaning:
      'Divide camera depth into ranges for a directional light. Usually give nearby objects more shadow detail.',
  },
  {
    name: 'Ray-traced shadows',
    meaning:
      'Trace visibility towards a light. Shadow softness depends on emitter size, sampling and filtering.',
  },
  {
    id: 'shadows-pcf-pcss-soft-shadows',
    name: 'PCF vs PCSS soft shadows',
    meaning:
      'Percentage-closer filtering averages shadow comparisons over an area. PCSS estimates blocker distance to vary that area and soften shadows away from contact.',
  },
  {
    name: 'Contact shadows',
    meaning:
      'Small shadows ground objects where they meet. Screen-space contact shadows can add fine detail missed by a shadow map.',
  },
  {
    id: 'shadows-shadow-bias-acne-peter-panning',
    name: 'Shadow bias, acne and peter-panning',
    meaning:
      'Too little depth offset can stripe a surface with self-shadowing. Too much detaches the shadow from its caster.',
  },
  {
    name: 'Ambient occlusion (SSAO / GTAO / RTAO)',
    meaning:
      'Estimate how much nearby geometry blocks ambient light. SSAO and GTAO commonly use screen data, while RTAO traces rays into the scene.',
  },
  {
    name: 'Specular occlusion',
    meaning:
      'Dimming reflections in crevices where the environment would be blocked.',
  },
];
