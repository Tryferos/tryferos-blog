import type { RewardScene } from '@/types/vocabulary.types';

export type SerializedTermItem = {
  id: string;
  aliases?: string[];
  name: string;
  meaning: string;
  plateHref: string;
  detailHref?: string;
  isBreakdown?: boolean;
  exampleLabel?: string;
  scene?: RewardScene;
  related?: { name: string; href: string };
};

export type SerializedTermGroup = {
  slug: string;
  title: string;
  description: string;
  areaHeading?: string;
  terms: SerializedTermItem[];
};
