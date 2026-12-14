import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { Separator } from '@/components/ui/Separator';
import * as topicModel from '@/models/topic.model';
import type { PublishedArticle, Topic } from '@/types/content.types';

const nextDirection = 'next';

type Props = { topic: Topic; article: PublishedArticle };

export function SeriesNavigation({ topic, article }: Props) {
  const { previous, next } = topicModel.neighboursOf(topic, article);

  return (
    <>
      <Spacer size="2xl" />
      <Column render={<nav aria-label="More articles" />} gap="lg">
        <Separator />
        <Row wrap gap="lg" className="justify-between">
          {previous ? (
            <PagerLink
              href={topicModel.articleHref(topic, previous)}
              label="Previous article"
              title={previous.title}
              direction="previous"
            />
          ) : (
            <PagerLink
              href={topicModel.sectionHref(topic)}
              label="All articles"
              title={topic.title}
              direction="previous"
            />
          )}
          {next && (
            <PagerLink
              href={topicModel.articleHref(topic, next)}
              label="Next article"
              title={next.title}
              direction="next"
            />
          )}
        </Row>
      </Column>
    </>
  );
}

type PagerLinkProps = {
  href: string;
  label: string;
  title: string;
  direction: 'previous' | 'next';
};

function PagerLink({ href, label, title, direction }: PagerLinkProps) {
  const isNext = direction === nextDirection;
  return (
    <Item
      render={<Link href={href} prefetch />}
      variant="plain"
      size="flush"
      className={isNext ? 'flex-1 basis-55 justify-end' : 'flex-1 basis-55'}
    >
      <Item.Header className={isNext ? 'justify-end' : 'justify-start'}>
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
      </Item.Header>
      <Item.Title size="lg">
        {!isNext && <IconArrowLeft className="size-4.5 text-primary" />}
        {title}
        {isNext && <IconArrowRight className="size-4.5 text-primary" />}
      </Item.Title>
    </Item>
  );
}
