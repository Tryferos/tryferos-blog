import { designTermGroups } from './design.term-groups';
import { gameTermGroups } from './game.term-groups';
import { gamificationTermGroups } from './gamification.term-groups';
import { illustrationTermGroups } from './illustration.term-groups';
import type {
  TermGroup,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

export const sectionTermGroups = {
  design: designTermGroups,
  game: gameTermGroups,
  illustration: illustrationTermGroups,
  gamification: gamificationTermGroups,
} satisfies Record<VocabularySectionSlug, TermGroup[]>;
