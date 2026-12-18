import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { TermBreakdownScreen } from '@/features/term-breakdown';
import { TermExampleScreen } from '@/features/term-example';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

export function generateStaticParams() {
  return vocabularySections.flatMap(section =>
    termModel
      .detailParams(sectionTermGroups[section.slug])
      .map(param => ({ section: section.slug, ...param })),
  );
}

async function resolve(
  params: PageProps<'/vocabulary/[section]/[term]'>['params'],
) {
  const { section: sectionSlug, term: termId } = await params;
  const section = vocabularySectionModel.find(vocabularySections, sectionSlug);
  if (!section) return undefined;
  const match = termModel.find(sectionTermGroups[section.slug], termId);
  if (!match) return undefined;
  const breakdown = termModel.breakdown(match.group, match.term);
  const example = termModel.example(match.group, match.term);
  const hasDetail = breakdown !== undefined || example !== undefined;
  if (!hasDetail) return undefined;
  return { section, match, breakdown, example };
}

export async function generateMetadata({
  params,
}: PageProps<'/vocabulary/[section]/[term]'>): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};

  return {
    title: resolved.breakdown
      ? `${resolved.match.term.name}: breakdown`
      : `${resolved.match.term.name}: example`,
    description: resolved.match.term.meaning,
  };
}

export default async function TermDetailPage({
  params,
}: PageProps<'/vocabulary/[section]/[term]'>) {
  const resolved = await resolve(params);
  if (!resolved) notFound();

  const { section, match, breakdown, example } = resolved;
  if (breakdown)
    return (
      <TermBreakdownScreen
        section={section}
        group={match.group}
        term={match.term}
        breakdown={breakdown}
      />
    );
  if (!example) notFound();
  return (
    <TermExampleScreen
      section={section}
      group={match.group}
      term={match.term}
      example={example}
    />
  );
}
