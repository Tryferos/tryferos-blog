'use client';

import type { SearchGroupOf, SearchScope } from '@/types/search.types';
import type { TermLink } from '@/types/vocabulary.types';

import { SearchLauncher } from './SearchLauncher.shared';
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
  groups: SearchGroupOf<TermLink>[];
  scope?: SearchScope<TermLink>;
};

export function TermSearch({ groups, scope }: Props) {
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
