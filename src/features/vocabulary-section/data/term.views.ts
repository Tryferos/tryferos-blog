import { IconAlignLeft, IconList, IconPhoto } from '@tabler/icons-react';

import type { TermView } from '../types/term-view.types';

export const termViews = [
  { view: 'plates', label: 'With images', Icon: IconPhoto },
  { view: 'text', label: 'Text only', Icon: IconAlignLeft },
  { view: 'names', label: 'Terms only', Icon: IconList },
] as const satisfies { view: TermView; label: string; Icon: unknown }[];
