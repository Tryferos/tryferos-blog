import {
  IconBug,
  IconChecks,
  IconFlame,
  IconHash,
  IconListDetails,
  IconTool,
  type Icon,
} from '@tabler/icons-react';

export const sectionIcons: Record<string, Icon> = {
  'the-problem': IconBug,
  'why-it-hurts': IconFlame,
  'the-fix': IconTool,
  result: IconChecks,
  'sum-up': IconListDetails,
};

export const fallbackSectionIcon = IconHash;
