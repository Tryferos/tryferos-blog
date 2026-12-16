import type { ReactNode } from 'react';

import { VocabularyLayoutFooter } from './vocabulary-layout.footer';

type Props = { children: ReactNode };

export function VocabularyLayout({ children }: Props) {
  return (
    <>
      {children}
      <VocabularyLayoutFooter />
    </>
  );
}
