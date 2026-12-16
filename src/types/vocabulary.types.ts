import type { Icon } from '@tabler/icons-react';

import type { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import type { SearchScope } from '@/types/search.types';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

export type ThemedImage = { light: string; dark: string };

type TermExampleShot = { label: string; image: ThemedImage };

export type TermExample = {
  shots: TermExampleShot[];
};

export type RewardScene = 'order-completed';

export type TermBreakdown = { scene: RewardScene };

export type Term = {
  name: string;
  meaning: string;
  example?: TermExample;
  breakdown?: TermBreakdown;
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
