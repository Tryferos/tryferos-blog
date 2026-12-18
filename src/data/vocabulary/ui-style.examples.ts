import type { TermExample, UiStyle } from '@/types/vocabulary.types';

function musicPlayerExample(
  uiStyle: UiStyle,
  description: string,
): TermExample {
  return {
    linkLabel: 'Examples',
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
    'A cropped red circle, a large track number and a flush-left title sit on one grid of heavy rules. The play button is a plain red square.',
  ),
  'ui-styles-brutalism': musicPlayerExample(
    'brutalism',
    'Times type, underlined blue links, grey default buttons and pure primary colours, as if the browser styled the page.',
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
    'A wooden case, a stitched leather strip, a brushed-metal plate with screws, an amber display and a ridged play dial.',
  ),
  'ui-styles-flat-design': musicPlayerExample(
    'flat',
    'Solid colours and simple silhouettes with no shadows. Colour alone separates the cover, the progress bar and the play button.',
  ),
};
