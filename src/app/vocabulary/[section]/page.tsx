import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { VocabularySectionScreen } from '@/features/vocabulary-section';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';

export function generateStaticParams() {
  return vocabularySectionModel.params(vocabularySections);
}

export async function generateMetadata({
  params,
}: PageProps<'/vocabulary/[section]'>): Promise<Metadata> {
  const { section: slug } = await params;
  const section = vocabularySectionModel.find(vocabularySections, slug);
  if (!section) return {};

  return {
    title: section.title,
    description: section.description,
  };
}

export default async function SectionPage({
  params,
}: PageProps<'/vocabulary/[section]'>) {
  const { section: slug } = await params;
  const section = vocabularySectionModel.find(vocabularySections, slug);
  if (!section) notFound();

  return <VocabularySectionScreen section={section} />;
}
