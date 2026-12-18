import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { TermBreakdownScreen } from '@/features/term-breakdown';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

const termGroups = sectionTermGroups.gamification;

export function generateStaticParams() {
  return termModel.breakdownParams(termGroups);
}

async function resolve(
  params: PageProps<'/vocabulary/gamification/[term]'>['params'],
) {
  const { term: termId } = await params;
  const section = vocabularySectionModel.find(
    vocabularySections,
    'gamification',
  );
  if (!section) return undefined;
  const match = termModel.find(termGroups, termId);
  const breakdown = match?.term.breakdown;
  if (!match || !breakdown) return undefined;
  return { section, match, breakdown };
}

export async function generateMetadata({
  params,
}: PageProps<'/vocabulary/gamification/[term]'>): Promise<Metadata> {
  const resolved = await resolve(params);
  if (!resolved) return {};

  return {
    title: `${resolved.match.term.name}: breakdown`,
    description: resolved.match.term.meaning,
  };
}

export default async function TermBreakdownPage({
  params,
}: PageProps<'/vocabulary/gamification/[term]'>) {
  const resolved = await resolve(params);
  if (!resolved) notFound();

  const { section, match, breakdown } = resolved;
  return (
    <TermBreakdownScreen
      section={section}
      group={match.group}
      term={match.term}
      breakdown={breakdown}
    />
  );
}
