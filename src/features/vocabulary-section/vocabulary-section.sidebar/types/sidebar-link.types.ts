import type { ReactNode } from 'react';

import type { Section } from '@/types/content.types';

export type SidebarLinkItem = Section & { icon: ReactNode; count?: number };
