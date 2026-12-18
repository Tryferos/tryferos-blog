import type { TermExample, UiStyle } from '@/types/vocabulary.types';

function musicPlayerExample(uiStyle: UiStyle): TermExample {
  return {
    linkLabel: 'Examples',
    shots: [{ label: 'Now playing', uiStyle }],
  };
}

export const uiStyleExamples: Partial<Record<string, TermExample>> = {
  'ui-styles-minimalism': musicPlayerExample('minimalism'),
  'ui-styles-swiss-international-style': musicPlayerExample('swiss'),
  'ui-styles-brutalism': musicPlayerExample('brutalism'),
  'ui-styles-neobrutalism': musicPlayerExample('neobrutalism'),
  'ui-styles-glassmorphism': musicPlayerExample('glassmorphism'),
  'ui-styles-neumorphism': musicPlayerExample('neumorphism'),
  'ui-styles-skeuomorphism': musicPlayerExample('skeuomorphism'),
  'ui-styles-flat-design': musicPlayerExample('flat'),
};
