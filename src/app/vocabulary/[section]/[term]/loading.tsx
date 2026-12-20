'use client';

import { useParams } from 'next/navigation';

import { termBreakdowns } from '@/data/vocabulary/term.breakdowns';
import { TermBreakdownSkeleton } from '@/features/term-breakdown/skeleton';
import { TermExampleSkeleton } from '@/features/term-example/skeleton';

export default function TermDetailLoading() {
  const { term } = useParams<{ term: string }>();
  const isBreakdown = termBreakdowns[term] !== undefined;
  if (isBreakdown) return <TermBreakdownSkeleton />;
  return <TermExampleSkeleton />;
}
