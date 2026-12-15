import { showcaseHref } from '@/data/vocabulary.config';
import type { ThemedImage, Term } from '@/types/vocabulary.types';

function landingShot(name: string): ThemedImage {
  return {
    light: `${showcaseHref}/${name}-light.jpg`,
    dark: `${showcaseHref}/${name}-dark.jpg`,
  };
}

const landingBefore = landingShot('landing-before');

export const lineArtTerms: Term[] = [
  {
    name: 'Isometric line art',
    meaning:
      'Thin, even-weight lines on a 30° grid with no perspective, dashed where edges hide.',
    beforeAfter: {
      prompt:
        'Isometric line art / axonometric monoline. Thin lines of one stroke weight, a 30° isometric grid, no perspective, no fills, dashed lines for hidden edges and flows, layered stacked plates, small arrow glyphs.',
      caption:
        'An exploded stack of writing plates and an open card catalogue fill the empty margins.',
      before: landingBefore,
      after: landingShot('isometric-line-art'),
    },
  },
  {
    name: 'Patent drawing',
    meaning:
      'A precise plate with numbered callouts, dashed hidden parts and a “Fig. 1” caption.',
    beforeAfter: {
      prompt:
        'Patent drawing style. A 19th-century patent plate: precise line drawing, hidden lines dashed, numbered reference callouts with thin leader lines, exploded views, section hatching, a tiny “Fig. 1” caption.',
      caption:
        'An invented indexing engine and an exploded lexicon wheel, each with numbered callouts.',
      before: landingBefore,
      after: landingShot('patent-drawing'),
    },
  },
  {
    name: 'Blueprint / schematic',
    meaning:
      'Drafting language: dimension lines, dash-dot centre lines, section views and a title block.',
    beforeAfter: {
      prompt:
        'Blueprint / schematic illustration. Dimension lines with tick arrows, dash-dot centre lines, construction grids, plan and section views, title-block fragments, registration marks, a schematic flow with nodes and connectors. No blue background.',
      caption:
        'A flanged hub drawn in plan and section, beside a flowchart of the post-AI pipeline.',
      before: landingBefore,
      after: landingShot('blueprint-schematic'),
    },
  },
  {
    name: 'Codex sketch',
    meaning:
      'A Renaissance notebook page: compass construction lines, gears, hatching and margin notes.',
    beforeAfter: {
      prompt:
        'Renaissance codex sketch / technical engraving. A 1500s polymath’s notebook: compass-and-straightedge construction lines left in, a golden spiral, gears, an armillary sphere, etching-style hatching and mirror-written margin notes.',
      caption:
        'An armillary sphere, a golden spiral, meshing gears and a lens study with mirror-written notes.',
      before: landingBefore,
      after: landingShot('codex-sketch'),
    },
  },
];
