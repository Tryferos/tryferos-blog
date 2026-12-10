import type { ReactNode } from 'react';

export type ChangedLine = {
  variant: 'default' | 'added' | 'removed';
  content: ReactNode;
};
