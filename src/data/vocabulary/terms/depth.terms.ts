import type { Term } from '@/types/vocabulary.types';

export const depthTerms: Term[] = [
  {
    name: 'Elevation scale',
    meaning: 'Named shadow levels for raised surfaces.',
  },
  {
    name: 'Layered shadows',
    meaning: 'Several soft shadows stacked for a natural look.',
  },
  {
    name: 'Inset highlights',
    meaning: 'A 1px light line on a top edge, like a bevel.',
  },
  {
    name: 'Border vs shadow separation',
    meaning: 'Divide surfaces with a line, or lift them with shadow.',
  },
  {
    name: 'Hairline borders',
    meaning: 'The thinnest visible line, often 0.5–1px at low contrast.',
  },
  {
    name: 'Corner radius scale',
    meaning: 'A small set of radii used everywhere.',
  },
  {
    name: 'Concentric radii',
    meaning: 'Inner radius = outer radius minus padding.',
  },
  {
    name: 'Corner smoothing / squircles',
    meaning: 'Corners that ease into the curve, like iOS icons.',
  },
  {
    name: 'Background blur / glass',
    meaning: 'A frosted panel that blurs what is behind it.',
  },
  {
    name: 'Noise / grain',
    meaning: 'A faint speckle texture over flat colour.',
  },
  {
    name: 'Dividers vs spacing',
    meaning: 'Separate list items with lines, or just with gaps.',
  },
];
