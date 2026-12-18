import { Suspense } from 'react';

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { TermBreakdownSkeleton } from '@/features/term-breakdown/skeleton';
import { TermExampleSkeleton } from '@/features/term-example/skeleton';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

export default async function TermLayout({
  children,
  params,
}: LayoutProps<'/vocabulary/[section]/[term]'>) {
  const { section: sectionSlug, term: termId } = await params;
  const section = vocabularySectionModel.find(vocabularySections, sectionSlug);
  const match =
    section && termModel.find(sectionTermGroups[section.slug], termId);
  const isBreakdown = match?.term.breakdown !== undefined;

  return (
    <Suspense
      fallback={
        isBreakdown ? <TermBreakdownSkeleton /> : <TermExampleSkeleton />
      }
    >
      {children}
    </Suspense>
  );
}
