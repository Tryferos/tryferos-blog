'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { lazy, Suspense } from 'react';

import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';

import { SearchLauncher, SearchLauncherTrigger } from './SearchLauncher.shared';

const termSearchCopy = {
  title: 'Search terms',
  description: 'Find a vocabulary term by its name or meaning.',
  placeholder: 'Search terms…',
  noun: { one: 'term', many: 'terms' },
};

const TermSearchDialog = lazy(
  () => import('./search-dialog/term/TermSearchDialog'),
);

export function TermSearch() {
  return (
    <Suspense
      fallback={<SearchLauncherTrigger label={termSearchCopy.placeholder} />}
    >
      <ScopedTermSearch />
    </Suspense>
  );
}

function ScopedTermSearch() {
  const activeSlug = useSelectedLayoutSegment();
  const activeSection = vocabularySections.find(
    section => section.slug === activeSlug,
  );
  const label =
    activeSection === undefined
      ? termSearchCopy.placeholder
      : `Search ${activeSection.title.toLowerCase()}…`;

  return (
    <SearchLauncher label={label} onPrepare={preloadTermSearchDialog}>
      {controls => (
        <Suspense fallback={null}>
          <TermSearchDialog
            {...controls}
            copy={termSearchCopy}
            activeSlug={activeSlug}
          />
        </Suspense>
      )}
    </SearchLauncher>
  );
}

function preloadTermSearchDialog() {
  void import('./search-dialog/term/TermSearchDialog');
}
