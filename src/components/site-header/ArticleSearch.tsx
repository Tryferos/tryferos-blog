'use client';

import type { ArticleLink, SearchGroup } from '@/types/content.types';

import { SearchLauncher } from './SearchLauncher.shared';
import { ArticlePreview } from './search-dialog/article/ArticlePreview';
import { ArticleResult } from './search-dialog/article/ArticleResult';
import { SearchDialog } from './search-dialog/SearchDialog.shared';

const articleSearchCopy = {
  title: 'Search articles',
  description: 'Find an article by its title, topic or summary.',
  placeholder: 'Search articles…',
  noun: { one: 'article', many: 'articles' },
};

type Props = { groups: SearchGroup[] };

export function ArticleSearch({ groups }: Props) {
  return (
    <SearchLauncher label={articleSearchCopy.placeholder}>
      {controls => (
        <SearchDialog
          {...controls}
          copy={articleSearchCopy}
          groups={groups}
          getSearchText={articleSearchText}
          renderResult={props => <ArticleResult {...props} />}
          renderPreview={props => <ArticlePreview {...props} />}
        />
      )}
    </SearchLauncher>
  );
}

function articleSearchText(groupTitle: string, link: ArticleLink) {
  return `${groupTitle} ${link.title} ${link.description}`;
}
