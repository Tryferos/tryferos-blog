import type { TermExample, UiStyle } from '@/types/vocabulary.types';

function musicPlayerExample(
  uiStyle: UiStyle,
  description: string,
): TermExample {
  return {
    linkLabel: 'Music player',
    shots: [{ label: 'Now playing', uiStyle, description }],
  };
}

export const uiStyleExamples: Partial<Record<string, TermExample>> = {
  'ui-styles-minimalism': musicPlayerExample(
    'minimalism',
    'Hairline progress, one solid play button and wide margins. Everything else steps back into grey.',
  ),
  'ui-styles-swiss-international-style': musicPlayerExample(
    'swiss',
    'A red cover block, an oversized flush-left title and a heavy rule align to one grid. The play button is a plain square.',
  ),
  'ui-styles-brutalism': musicPlayerExample(
    'brutalism',
    'Monospace labels, a serif title, underlined blue links and bare boxed controls. The grid behind the cover stays visible.',
  ),
  'ui-styles-neobrutalism': musicPlayerExample(
    'neobrutalism',
    'Bright blocks with thick black outlines and hard offset shadows. The play button reads like a cut-out sticker.',
  ),
  'ui-styles-glassmorphism': musicPlayerExample(
    'glassmorphism',
    'Frosted panels blur a colourful gradient behind them. A thin bright edge separates each panel from the background.',
  ),
  'ui-styles-neumorphism': musicPlayerExample(
    'neumorphism',
    'Controls rise out of the same grey surface with paired light and dark shadows. The pressed play button sinks in.',
  ),
  'ui-styles-skeuomorphism': musicPlayerExample(
    'skeuomorphism',
    'A glossy cover, a brushed-metal control plate, round metal buttons and a recessed progress groove.',
  ),
  'ui-styles-flat-design': musicPlayerExample(
    'flat',
    'Solid colours and simple silhouettes with no shadows. Colour alone separates the cover, the progress bar and the play button.',
  ),
};
