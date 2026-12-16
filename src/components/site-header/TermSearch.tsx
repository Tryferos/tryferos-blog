'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { Suspense } from 'react';

import type { TermSearchSection } from '@/types/vocabulary.types';

import { SearchLauncher, SearchLauncherTrigger } from './SearchLauncher.shared';
import { SearchDialog } from './search-dialog/SearchDialog.shared';
import { TermPreview } from './search-dialog/term/TermPreview';
import { TermResult } from './search-dialog/term/TermResult';

const termSearchCopy = {
  title: 'Search terms',
  description: 'Find a vocabulary term by its name or meaning.',
  placeholder: 'Search terms…',
  noun: { one: 'term', many: 'terms' },
};

type Props = {
  sections: TermSearchSection[];
};

export function TermSearch({ sections }: Props) {
  return (
    <Suspense
      fallback={<SearchLauncherTrigger label={termSearchCopy.placeholder} />}
    >
      <ScopedTermSearch sections={sections} />
    </Suspense>
  );
}

type ScopedTermSearchProps = {
  sections: TermSearchSection[];
};

function ScopedTermSearch({ sections }: ScopedTermSearchProps) {
  const activeSlug = useSelectedLayoutSegment();
  const groups = sections.flatMap(section => section.groups);
  const scope = sections.find(section => section.slug === activeSlug);
  const label =
    scope === undefined
      ? termSearchCopy.placeholder
      : `Search ${scope.title.toLowerCase()}…`;
  return (
    <SearchLauncher label={label}>
      {controls => (
        <SearchDialog
          {...controls}
          copy={termSearchCopy}
          groups={groups}
          scope={scope}
          renderResult={props => <TermResult {...props} />}
          renderPreview={props => <TermPreview {...props} />}
        />
      )}
    </SearchLauncher>
  );
}
