'use client';

import type { SearchGroupOf } from '@/types/search.types';
import type { TermLink } from '@/types/vocabulary.types';

import { SearchLauncher } from './SearchLauncher.shared';
import { SearchDialog } from './search-dialog/SearchDialog.shared';
import { TermPreview } from './search-dialog/term/TermPreview';
import { TermResult } from './search-dialog/term/TermResult';

const termSearchCopy = {
  title: 'Search terms',
  description: 'Find a vocabulary term by its name, meaning or prompt.',
  placeholder: 'Search terms…',
  noun: { one: 'term', many: 'terms' },
};

type Props = { groups: SearchGroupOf<TermLink>[] };

export function TermSearch({ groups }: Props) {
  return (
    <SearchLauncher label={termSearchCopy.placeholder}>
      {controls => (
        <SearchDialog
          {...controls}
          copy={termSearchCopy}
          groups={groups}
          renderResult={props => <TermResult {...props} />}
          renderPreview={props => <TermPreview {...props} />}
        />
      )}
    </SearchLauncher>
  );
}
