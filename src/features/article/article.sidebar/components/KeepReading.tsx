import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { Separator } from '@/components/ui/Separator';
import * as topicModel from '@/models/topic.model';
import type { PublishedArticle, Topic } from '@/types/content.types';

type Props = { topic: Topic; article: PublishedArticle };

export function KeepReading({ topic, article }: Props) {
  const { upNext, more } = topicModel.keepReading(topic, article);
  const hasUpNext = upNext !== undefined;
  const hasMore = more.length > 0;
  if (!hasUpNext && !hasMore) return null;

  return (
    <section aria-labelledby="keep-reading-title">
      <Eyebrow id="keep-reading-title">Keep reading</Eyebrow>
      <Spacer size="md" />
      {hasUpNext && <UpNext topic={topic} article={upNext} />}
      {hasUpNext && hasMore && <MoreInSeriesHeading />}
      {hasMore && <SeriesArticles topic={topic} articles={more} />}
      <WholeSeriesLink topic={topic} />
    </section>
  );
}

type UpNextProps = { topic: Topic; article: PublishedArticle };

function UpNext({ topic, article }: UpNextProps) {
  return (
    <Item
      render={<Link href={topicModel.articleHref(topic, article)} prefetch />}
      variant="plain"
      size="flush"
    >
      <Item.Content>
        <span className="text-xs text-muted-foreground">
          Up next · Part {topicModel.partOf(topic, article)}
        </span>
        <Item.Title size="md">{article.title}</Item.Title>
      </Item.Content>
    </Item>
  );
}

function MoreInSeriesHeading() {
  return (
    <>
      <Spacer size="lg" />
      <p className="text-sm font-medium text-prose">More in this series</p>
      <Spacer size="xs" />
    </>
  );
}

type SeriesArticlesProps = { topic: Topic; articles: PublishedArticle[] };

function SeriesArticles({ topic, articles }: SeriesArticlesProps) {
  return (
    <Column render={<ul />}>
      {articles.map(article => (
        <li key={article.slug}>
          <div className="py-3">
            <SeriesArticleLink topic={topic} article={article} />
          </div>
          <Separator />
        </li>
      ))}
    </Column>
  );
}

type SeriesArticleLinkProps = { topic: Topic; article: PublishedArticle };

function SeriesArticleLink({ topic, article }: SeriesArticleLinkProps) {
  return (
    <Item
      render={<Link href={topicModel.articleHref(topic, article)} prefetch />}
      variant="plain"
      size="flush"
    >
      <Item.Content>
        <Item.Title size="sm">{article.title}</Item.Title>
        <PartLabel topic={topic} article={article} />
      </Item.Content>
    </Item>
  );
}

type PartLabelProps = { topic: Topic; article: PublishedArticle };

function PartLabel({ topic, article }: PartLabelProps) {
  return (
    <span className="text-xs text-muted-foreground">
      Part {topicModel.partOf(topic, article)}
    </span>
  );
}

type WholeSeriesLinkProps = { topic: Topic };

function WholeSeriesLink({ topic }: WholeSeriesLinkProps) {
  return (
    <>
      <Spacer size="md" />
      <Link
        href={topicModel.sectionHref(topic)}
        className="block w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Row render={<span />} gap="sm" className="items-center">
          View the whole series
          <IconArrowRight className="size-3.5" />
        </Row>
      </Link>
    </>
  );
}
