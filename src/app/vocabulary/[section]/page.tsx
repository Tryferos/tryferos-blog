import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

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
    title: `${section.title} vocabulary`,
    description: section.description,
  };
}

type SectionPageProps = PageProps<'/vocabulary/[section]'>;
type SectionRouteProps = { params: SectionPageProps['params'] };

export default function SectionPage({ params }: SectionPageProps) {
  return (
    <Suspense>
      <SectionRoute params={params} />
    </Suspense>
  );
}

async function SectionRoute({ params }: SectionRouteProps) {
  const { section: slug } = await params;
  const section = vocabularySectionModel.find(vocabularySections, slug);
  if (!section) notFound();

  return <VocabularySectionScreen section={section} />;
}
