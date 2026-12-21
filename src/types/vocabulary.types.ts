import type { Icon } from '@tabler/icons-react';

import type { listSeparations } from '@/data/list.separations';
import type { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import type { SearchScope } from '@/types/search.types';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

export type ThemedImage = { light: string; dark: string };

export type ListSeparation =
  (typeof listSeparations)[keyof typeof listSeparations];

export type UiStyle =
  | 'minimalism'
  | 'swiss'
  | 'brutalism'
  | 'neobrutalism'
  | 'glassmorphism'
  | 'neumorphism'
  | 'skeuomorphism'
  | 'flat';

export type SongProgress = Partial<Record<string, number>>;

export type SeparationShot = { label: string; separation: ListSeparation };

type TermExampleShot = { label: string } & (
  | { image: ThemedImage }
  | { shadow: string; description: string }
  | { uiStyle: UiStyle }
  | { separation: ListSeparation }
);

export type UiStyleTab = {
  id: string;
  name: string;
  meaning: string;
  uiStyle: UiStyle;
  href: string;
  sectionHref: string;
};

export type TermExample = {
  linkLabel?: string;
  shots: TermExampleShot[];
};

export type RewardScene = 'order-completed';

export type TermBreakdown = { scene: RewardScene };

export type Term = {
  id?: string;
  aliases?: string[];
  related?: { section: VocabularySectionSlug; id: string };
  name: string;
  meaning: string;
};

export type TermMatch = { group: TermGroup; term: Term };

export type TermGroup = {
  slug: string;
  title: string;
  description: string;
  Icon: Icon;
  terms: Term[];
};

export type TermLink = {
  href: string;
  plateHref: string;
  scene?: RewardScene;
  name: string;
  meaning: string;
};

export type TermSearchSection = SearchScope<TermLink> & {
  slug: VocabularySectionSlug;
};
