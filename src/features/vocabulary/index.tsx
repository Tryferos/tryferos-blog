import { HeaderBlueprint } from '@/components/blueprint-drawing/HeaderBlueprint.shared';
import { Column } from '@/components/shared/Column';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { vocabularySheet } from '@/data/blueprint-sheets/vocabulary.sheet';
import { vocabularyDescription } from '@/data/vocabulary.config';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { SectionListItem } from './components/SectionListItem';

export function VocabularyScreen() {
  return (
    <PageMain>
      <div className="relative isolate">
        <Reveal part="header" render={<header />} className="max-w-2xl">
          <PageBreadcrumb current="AI Vocabulary" />
          <Spacer size="lg" />
          <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            AI Vocabulary
          </h1>
          <Spacer size="md" />
          <p className="text-lg leading-relaxed text-prose">
            {vocabularyDescription}
          </p>
        </Reveal>
        <HeaderBlueprint sheet={vocabularySheet} />
      </div>
      <Spacer size="xl" />
      <Column render={<ol />} divided className="max-w-3xl">
        {vocabularySections.map(section => (
          <SectionListItem key={section.slug} section={section} />
        ))}
      </Column>
    </PageMain>
  );
}
