'use client';

import { PageHeart } from '@/components/page-heart/PageHeart.shared';
import { analyticsEvents } from '@/data/analytics.events';
import { track } from '@/lib/analytics';

type Props = { articleSlug: string; articleTitle: string };

export function ArticleHeart({ articleSlug, articleTitle }: Props) {
  return (
    <PageHeart
      slug={articleSlug}
      title={articleTitle}
      onTap={tapCount => {
        track(analyticsEvents.articleHeartTapped, {
          article_slug: articleSlug,
          tap_count: tapCount,
        });
      }}
      onFill={() => {
        track(analyticsEvents.articleHeartFilled, {
          article_slug: articleSlug,
        });
      }}
    />
  );
}
