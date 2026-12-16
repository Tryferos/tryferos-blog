import type { ReactNode } from 'react';

import { VocabularyLayoutFooter } from './vocabulary-layout.footer';
import { VocabularyLayoutHeader } from './vocabulary-layout.header';

type Props = { children: ReactNode };

export function VocabularyLayout({ children }: Props) {
  return (
    <>
      <VocabularyLayoutHeader />
      {children}
      <VocabularyLayoutFooter />
    </>
  );
}
