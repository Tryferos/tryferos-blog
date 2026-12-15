import {
  IconBoxMultiple,
  IconBrush,
  IconChartDots,
  IconPalette,
  IconPencil,
  IconTexture,
} from '@tabler/icons-react';

import type { TermGroup } from '@/types/vocabulary.types';

import { diagramStyleTerms } from './terms/diagram-styles.terms';
import { handDrawnTerms } from './terms/hand-drawn.terms';
import { shapeAndColourTerms } from './terms/shape-and-colour.terms';
import { textureAndPrintTerms } from './terms/texture-and-print.terms';
import { threeDLookingTerms } from './terms/three-d-looking.terms';
import { lineArtTerms } from './terms/line-art.terms';

export const illustrationTermGroups: TermGroup[] = [
  {
    slug: 'line-art',
    title: 'Line art',
    description:
      'Drawings made only of lines, from patent plates to notebook sketches.',
    Icon: IconPencil,
    terms: lineArtTerms,
  },
  {
    slug: 'shape-and-colour',
    title: 'Shape and colour',
    description:
      'How simple forms, limited palettes and colour blends give an illustration its style.',
    Icon: IconPalette,
    terms: shapeAndColourTerms,
  },
  {
    slug: 'texture-and-print',
    title: 'Texture and print',
    description: 'The marks left by ink, carved blocks and layers of paper.',
    Icon: IconTexture,
    terms: textureAndPrintTerms,
  },
  {
    slug: 'hand-drawn',
    title: 'Hand-drawn',
    description: 'How pencil, ink and paint give a drawing its character.',
    Icon: IconBrush,
    terms: handDrawnTerms,
  },
  {
    slug: 'diagram-styles',
    title: 'Diagram styles',
    description:
      'How symbols, lines and labels explain quantities, processes and places.',
    Icon: IconChartDots,
    terms: diagramStyleTerms,
  },
  {
    slug: '3d-looking',
    title: '3D-looking',
    description:
      'Ways to show depth, from blocky game sprites to lifelike renders.',
    Icon: IconBoxMultiple,
    terms: threeDLookingTerms,
  },
];
