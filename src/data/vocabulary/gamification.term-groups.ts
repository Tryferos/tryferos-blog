import { IconTrophy } from '@tabler/icons-react';

import type { TermGroup } from '@/types/vocabulary.types';

import { gamificationTerms } from './terms/gamification.terms';

export const gamificationTermGroups: TermGroup[] = [
  {
    slug: 'gamification',
    title: 'Gamification',
    description:
      'Rewards that make progress feel good, each with a live animation you can replay.',
    Icon: IconTrophy,
    terms: gamificationTerms,
  },
];
