import type { Term } from '../../types/vocabulary.types';

export const depthTerms: Term[] = [
  {
    name: 'Elevation scale',
    meaning: 'Named shadow levels for raised surfaces.',
    prompt: 'Use 4 elevation levels: flat, card, dropdown, modal.',
  },
  {
    name: 'Layered shadows',
    meaning: 'Several soft shadows stacked for a natural look.',
    prompt: 'Use layered shadows: a tight contact plus a wide soft one.',
  },
  {
    name: 'Inset highlights',
    meaning: 'A 1px light line on a top edge, like a bevel.',
    prompt: 'Add a 1px inset top highlight to dark buttons.',
  },
  {
    name: 'Border vs shadow separation',
    meaning: 'Divide surfaces with a line, or lift them with shadow.',
    prompt: 'Separate cards with hairline borders, not shadows.',
  },
  {
    name: 'Hairline borders',
    meaning: 'The thinnest visible line, often 0.5–1px at low contrast.',
    prompt: 'Use 1px hairline borders at 8% opacity.',
  },
  {
    name: 'Corner radius scale',
    meaning: 'A small set of radii used everywhere.',
    prompt: 'Radius scale: 4 for inputs, 12 for cards, full for pills.',
  },
  {
    name: 'Concentric radii',
    meaning: 'Inner radius = outer radius minus padding.',
    prompt: 'Make nested corners concentric: inner = outer − padding.',
  },
  {
    name: 'Corner smoothing / squircles',
    meaning: 'Corners that ease into the curve, like iOS icons.',
    prompt: 'Use squircle corners on app icons and avatars.',
  },
  {
    name: 'Background blur / glass',
    meaning: 'A frosted panel that blurs what is behind it.',
    prompt: 'Use a frosted glass panel: backdrop blur 16px, white 60%.',
  },
  {
    name: 'Noise / grain',
    meaning: 'A faint speckle texture over flat colour.',
    prompt: 'Add 4% film grain over the gradient to stop banding.',
  },
  {
    name: 'Dividers vs spacing',
    meaning: 'Separate list items with lines, or just with gaps.',
    prompt: 'Drop the dividers; separate list items with 16px gaps.',
  },
];
