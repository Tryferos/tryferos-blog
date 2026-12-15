import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { TermExampleScreen } from '@/features/term-example';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

export function generateStaticParams() {
  return vocabularySections.flatMap(section =>
    termModel
      .exampleParams(sectionTermGroups[section.slug])
      .map(param => ({ section: section.slug, ...param })),
  );
}

async function resolve(params: TermPageProps['params']) {
  const { section: sectionSlug, term: termId } = await params;
  const section = vocabularySectionModel.find(vocabularySections, sectionSlug);
  if (!section) return undefined;
  const match = termModel.find(sectionTermGroups[section.slug], termId);
  if (!match?.term.example) return undefined;
  return { section, match, example: match.term.example };
}

export async function generateMetadata({
  params,
}: PageProps<'/vocabulary/[section]/[term]'>): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};

  return {
    title: `${resolved.match.term.name}: example`,
    description: resolved.match.term.meaning,
  };
}

type TermPageProps = PageProps<'/vocabulary/[section]/[term]'>;
type TermRouteProps = { params: TermPageProps['params'] };

export default function TermExamplePage({ params }: TermPageProps) {
  return (
    <Suspense>
      <TermExampleRoute params={params} />
    </Suspense>
  );
}

async function TermExampleRoute({ params }: TermRouteProps) {
  const resolved = await resolve(params);
  if (!resolved) notFound();

  return (
    <TermExampleScreen
      section={resolved.section}
      group={resolved.match.group}
      term={resolved.match.term}
      example={resolved.example}
    />
  );
}
