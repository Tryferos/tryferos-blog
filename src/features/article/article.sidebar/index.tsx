import { SectionNav } from '@/components/section-nav/SectionNav.shared';
import { Column } from '@/components/shared/Column';
import * as articleModel from '@/models/article.model';
import type {
  ArticleModule,
  PublishedArticle,
  Topic,
} from '@/types/content.types';

import { fallbackSectionIcon, sectionIcons } from './data/section.icons';
import { ArticleHeart } from './components/article-heart/ArticleHeart';
import { KeepReading } from './components/KeepReading';

type Props = {
  topic: Topic;
  article: PublishedArticle;
  tableOfContents: ArticleModule['tableOfContents'];
};

export function ArticleSidebar({ topic, article, tableOfContents }: Props) {
  const links = articleModel.sectionsOf(tableOfContents).map(section => {
    const SectionIcon = sectionIcons[section.id] ?? fallbackSectionIcon;
    return { ...section, icon: <SectionIcon aria-hidden /> };
  });

  return (
    <aside
      aria-label="Article navigation"
      className="shrink-0 lg:sticky-below-site-header lg:w-fit lg:max-w-58"
    >
      <Column gap="lg">
        <SectionNav links={links} />
        <KeepReading topic={topic} article={article} />
        <ArticleHeart articleSlug={article.slug} articleTitle={article.title} />
      </Column>
    </aside>
  );
}
