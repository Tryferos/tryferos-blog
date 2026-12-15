import Image from 'next/image';
import type { ReactNode } from 'react';

import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Spacer } from '@/components/shared/Spacer';
import { blogHref } from '@/data/blog.config';
import * as topicModel from '@/models/topic.model';
import { ArticleIllustration } from './components/ArticleIllustration';
import { headerFade, headerPaper } from './data/article-header.images';
import * as articleModel from '@/models/article.model';
import type { Article, Topic } from '@/types/content.types';

type Props = {
  topic: Topic;
  article: Article;
  action?: ReactNode;
  children: ReactNode;
};

const cardSizes =
  '(min-width: 80rem) 73rem, (min-width: 48rem) calc(100vw - 1rem), calc(100vw - 3rem)';

export function ArticleLayout({ topic, article, action, children }: Props) {
  const isPublished = articleModel.isPublished(article);
  const headline = articleModel.headlineParts(article);

  return (
    <header>
      <PageBreadcrumb
        crumbs={[
          { href: blogHref, label: 'Articles' },
          { href: topicModel.sectionHref(topic), label: topic.title },
        ]}
      />
      <Spacer size="lg" />
      <div
        data-membrane-area
        data-blueprint={isPublished || undefined}
        className="group/hero relative isolate overflow-hidden rounded-2xl bg-hero-paper data-blueprint:bg-plate-paper lg:data-blueprint:flex lg:data-blueprint:flex-row-reverse lg:data-blueprint:items-center md:-mx-4 xl:-mx-16"
      >
        {isPublished ? (
          <div className="mx-auto w-full max-w-lg overflow-hidden lg:w-2/5 lg:mask-x-from-85%">
            <ArticleIllustration
              illustration={article.illustration}
              sizes={cardSizes}
              isBlueprint
            />
          </div>
        ) : (
          <UpcomingArtwork article={article} />
        )}
        {action !== undefined && (
          <div className="absolute top-2 right-2 md:top-4 md:right-4">
            {action}
          </div>
        )}
        {!isPublished && (
          <div aria-hidden className="aspect-100/44 w-full lg:aspect-100/22" />
        )}
        <div className="flex flex-col px-6 md:px-10 lg:group-data-blueprint/hero:w-3/5">
          {isPublished && <Spacer size="xl" />}
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-x-10 -inset-y-8 -z-10 max-w-3xl rounded-full bg-hero-paper/80 blur-2xl group-data-blueprint/hero:hidden lg:hidden"
            />
            <h1 className="relative max-w-2xl pl-5 before:absolute before:inset-y-4 before:left-0 before:w-1 before:rounded-full before:bg-ink-red group-data-blueprint/hero:before:bg-link font-sans text-3xl leading-hero-title font-bold tracking-hero-title text-balance text-foreground sm:text-4xl lg:text-5xl">
              {headline.lead}{' '}
              <span className="text-ink-red group-data-blueprint/hero:text-link">
                {headline.emphasis}
              </span>
            </h1>
            <Spacer size="sm" />
            <p className="max-w-xl pl-5 text-lg leading-hero-description text-foreground/80">
              {article.description}
            </p>
          </div>
          <Spacer size="lg" />
          {children}
          <Spacer size="lg" />
        </div>
      </div>
    </header>
  );
}

function UpcomingArtwork({ article }: { article: Article }) {
  return (
    <>
      <Image
        src={headerPaper.light}
        alt=""
        fill
        sizes={cardSizes}
        className="-z-10 object-cover object-bottom dark:hidden"
      />
      <Image
        src={headerPaper.dark}
        alt=""
        fill
        sizes={cardSizes}
        className="-z-10 hidden object-cover object-bottom dark:block"
      />
      <div className="absolute inset-x-0 top-0 -z-10 overflow-hidden mask-b-from-45% mask-b-to-100% lg:mask-b-from-85%">
        <ArticleIllustration
          illustration={article.illustration}
          sizes={cardSizes}
        />
      </div>
      <Image
        src={headerFade.light}
        alt=""
        fill
        sizes={cardSizes}
        className="-z-10 hidden object-cover object-left-bottom lg:block dark:lg:hidden"
      />
      <Image
        src={headerFade.dark}
        alt=""
        fill
        sizes={cardSizes}
        className="-z-10 hidden object-cover object-left-bottom dark:lg:block"
      />
    </>
  );
}
