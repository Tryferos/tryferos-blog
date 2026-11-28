import Image from 'next/image';
import Link from 'next/link';

import { PublishedDate } from '@/components/shared/PublishedDate';
import { Badge } from '@/components/ui/Badge';
import { Item } from '@/components/ui/Item';
import { thumbnailSizes } from '@/data/article-illustration.sizes';
import * as articleModel from '@/models/article.model';
import * as topicModel from '@/models/topic.model';
import type { Article, Topic } from '@/types/content.types';

type Props = { topic: Topic; article: Article };

export function ArticleListItem({ topic, article }: Props) {
  const isPublished = articleModel.isPublished(article);

  return (
    <li>
      <Item asChild variant="plain" size="flush" className="items-start">
        <Link href={topicModel.articleHref(topic, article)} prefetch>
          <Item.Header className="mb-2.5">
            <div className="relative w-full">
              <Image
                src={article.illustration.src}
                alt={article.illustration.alt}
                sizes={thumbnailSizes}
                className="h-auto w-full rounded-lg"
              />
              {!isPublished && (
                <Badge className="absolute -top-2 -right-4">Coming soon</Badge>
              )}
            </div>
          </Item.Header>
          <Item.Content>
            <span className="text-xs font-semibold tracking-widest text-link uppercase">
              {topic.title}
            </span>
            <Item.Title size="lg">{article.title}</Item.Title>
            {isPublished ? (
              <PublishedDate date={article.publishedAt} />
            ) : (
              <span className="text-sm text-muted-foreground">
                [Coming Soon...]
              </span>
            )}
          </Item.Content>
        </Link>
      </Item>
    </li>
  );
}
