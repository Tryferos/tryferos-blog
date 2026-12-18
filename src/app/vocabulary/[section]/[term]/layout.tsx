import { Suspense } from 'react';

import { TermBreakdownSkeleton } from '@/features/term-breakdown/skeleton';
import { TermExampleSkeleton } from '@/features/term-example/skeleton';
import * as termModel from '@/models/term.model';

export default async function TermLayout({
  children,
  params,
}: LayoutProps<'/vocabulary/[section]/[term]'>) {
  const { term: termId } = await params;
  const isBreakdown = termModel.isBreakdown(termId);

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
