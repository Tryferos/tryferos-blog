import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { ownerName } from '@/data/site.config';
import { siteOpenGraph } from '@/data/site.metadata';
import { topics } from '@/data/topics/content.topics';
import { ArticleScreen } from '@/features/article';
import * as articleModel from '@/models/article.model';
import * as topicModel from '@/models/topic.model';

export function generateStaticParams() {
  return topicModel.articleParams(topics);
}

export async function generateMetadata({
  params,
}: PageProps<'/blog/[topic]/[article]'>): Promise<Metadata> {
  const { topic: topicSlug, article: articleSlug } = await params;
  const entry = topicModel.findArticle(topics, topicSlug, articleSlug);
  if (!entry) return {};

  const { topic, article } = entry;
  const isPublished = articleModel.isPublished(article);

  return {
    title: article.title,
    description: article.description,
    robots: { index: isPublished },
    openGraph: {
      ...siteOpenGraph,
      type: 'article',
      section: topic.title,
      authors: [ownerName],
      publishedTime: isPublished ? article.publishedAt : undefined,
      images: articleModel.shareImage(article),
    },
  };
}

type ArticlePageProps = PageProps<'/blog/[topic]/[article]'>;
type ArticleRouteProps = { params: ArticlePageProps['params'] };

export default function ArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense>
      <ArticleRoute params={params} />
    </Suspense>
  );
}

async function ArticleRoute({ params }: ArticleRouteProps) {
  const { topic: topicSlug, article: articleSlug } = await params;
  const entry = topicModel.findArticle(topics, topicSlug, articleSlug);
  if (!entry) notFound();

  return <ArticleScreen topic={entry.topic} article={entry.article} />;
}
