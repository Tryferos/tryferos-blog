import { showcaseHref } from '@/data/vocabulary.config';
import type { ThemedImage, Term } from '@/types/vocabulary.types';

function drawing(name: string): ThemedImage {
  return {
    light: `${showcaseHref}/${name}-light.jpg`,
    dark: `${showcaseHref}/${name}-dark.jpg`,
  };
}

function drawings(name: string): ThemedImage[] {
  return [drawing(`${name}-drawing-1`), drawing(`${name}-drawing-2`)];
}

export const lineArtTerms: Term[] = [
  {
    name: 'Isometric line art',
    meaning:
      'Thin, even-weight lines on a 30° grid with no perspective, dashed where edges hide.',
    example: {
      prompt:
        'Isometric line art / axonometric monoline. Thin lines of one stroke weight, a 30° isometric grid, no perspective, no fills, dashed lines for hidden edges and flows, layered stacked plates, small arrow glyphs.',
      images: drawings('isometric-line-art'),
    },
  },
  {
    name: 'Patent drawing',
    meaning:
      'A precise plate with numbered callouts, dashed hidden parts and a “Fig. 1” caption.',
    example: {
      prompt:
        'Patent drawing style. A 19th-century patent plate: precise line drawing, hidden lines dashed, numbered reference callouts with thin leader lines, exploded views, section hatching, a tiny “Fig. 1” caption.',
      images: drawings('patent-drawing'),
    },
  },
  {
    name: 'Blueprint / schematic',
    meaning:
      'Drafting language: dimension lines, dash-dot centre lines, section views and a title block.',
    example: {
      prompt:
        'Blueprint / schematic illustration. Dimension lines with tick arrows, dash-dot centre lines, construction grids, plan and section views, title-block fragments, registration marks, a schematic flow with nodes and connectors. No blue background.',
      images: drawings('blueprint-schematic'),
    },
  },
  {
    name: 'Codex sketch',
    meaning:
      'A Renaissance notebook page: compass construction lines, gears, hatching and margin notes.',
    example: {
      prompt:
        'Renaissance codex sketch / technical engraving. A 1500s polymath’s notebook: compass-and-straightedge construction lines left in, a golden spiral, gears, an armillary sphere, etching-style hatching and mirror-written margin notes.',
      images: drawings('codex-sketch'),
    },
  },
];
