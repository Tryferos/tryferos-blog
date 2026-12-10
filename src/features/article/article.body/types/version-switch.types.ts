import type { ReactNode } from 'react';

export type Version = 'before' | 'changes' | 'after';

export type VersionPanes = {
  before: ReactNode;
  changes: ReactNode;
  after: ReactNode;
};
