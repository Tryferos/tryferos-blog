import type { ReactNode } from 'react';

import type { Section } from '@/types/content.types';

export type SectionNavItem = Section & { icon?: ReactNode; count?: number };
