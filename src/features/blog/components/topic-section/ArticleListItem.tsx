import Image from 'next/image';
import Link from 'next/link';

import { ArrowTrail } from '@/components/shared/ArrowTrail';
import { MetaLine } from '@/components/shared/MetaLine';
import { PublishedDate } from '@/components/shared/PublishedDate';
import { Spacer } from '@/components/shared/Spacer';
import { Badge } from '@/components/ui/Badge';
import { Item } from '@/components/ui/Item';
import { listThumbnailSizes } from '@/data/article-illustration.sizes';
import { ownerName } from '@/data/site.config';
import * as articleModel from '@/models/article.model';
import * as topicModel from '@/models/topic.model';
import type { Article, Topic } from '@/types/content.types';

type Props = { topic: Topic; article: Article };

export function ArticleListItem({ topic, article }: Props) {
  const isPublished = articleModel.isPublished(article);

  return (
    <li>
      <Item
        render={<Link href={topicModel.articleHref(topic, article)} prefetch />}
        variant="plain"
        size="thumbnail"
      >
        <Item.Media variant="thumbnail">
          <Image
            src={article.illustration.src}
            alt={article.illustration.alt}
            sizes={listThumbnailSizes}
          />
        </Item.Media>
        <Item.Content className="max-sm:basis-full">
          <Badge variant="soft">{topic.title}</Badge>
          <Item.Title size="xl-static">
            {article.title}
            <ArrowTrail />
          </Item.Title>
          <Item.Description variant="lead">
            {article.description}
          </Item.Description>
          <Spacer size="xs" />
          <MetaLine>
            <span>{ownerName}</span>
            {isPublished ? (
              <PublishedDate date={article.publishedAt} />
            ) : (
              <span>Coming soon</span>
            )}
          </MetaLine>
        </Item.Content>
      </Item>
    </li>
  );
}
