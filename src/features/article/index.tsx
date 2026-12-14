import { LazyMotion, domAnimation } from 'motion/react';

import { Column } from '@/components/shared/Column';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Separator } from '@/components/ui/Separator';
import * as articleModel from '@/models/article.model';
import type { Article, PublishedArticle, Topic } from '@/types/content.types';

import { ArticleBody } from './article.body';
import { ArticleSidebar } from './article.sidebar';
import { ArticleHeader } from './components/article-header/ArticleHeader';
import { ComingSoon } from './components/ComingSoon';
import { ReadingProgress } from './components/ReadingProgress';

type Props = { topic: Topic; article: Article };

export function ArticleScreen({ topic, article }: Props) {
  if (!articleModel.isPublished(article)) {
    return <ComingSoon topic={topic} article={article} />;
  }
  return <PublishedArticleScreen topic={topic} article={article} />;
}

type PublishedArticleScreenProps = { topic: Topic; article: PublishedArticle };

async function PublishedArticleScreen({
  topic,
  article,
}: PublishedArticleScreenProps) {
  const { default: Content, tableOfContents } = await article.load();

  return (
    <LazyMotion features={domAnimation}>
      <PageMain>
        <Column gap="xl">
          <ReadingProgress />
          <Reveal part="header">
            <ArticleHeader topic={topic} article={article} />
          </Reveal>
          <Reveal part="section" position={0}>
            <Separator />
          </Reveal>
          <Column
            render={<Reveal part="section" position={1} />}
            gap="xl"
            className="lg:flex-row lg:items-start lg:justify-between"
          >
            <ArticleBody topic={topic} article={article} Content={Content} />
            <ArticleSidebar
              topic={topic}
              article={article}
              tableOfContents={tableOfContents}
            />
          </Column>
        </Column>
      </PageMain>
    </LazyMotion>
  );
}
