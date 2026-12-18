'use client';

import { useParams } from 'next/navigation';

import { TermBreakdownSkeleton } from '@/features/term-breakdown/skeleton';
import { TermExampleSkeleton } from '@/features/term-example/skeleton';
import * as termModel from '@/models/term.model';

export default function TermDetailLoading() {
  const { term } = useParams<{ term: string }>();
  const isBreakdown = termModel.isBreakdown(term);
  if (isBreakdown) return <TermBreakdownSkeleton />;
  return <TermExampleSkeleton />;
}
