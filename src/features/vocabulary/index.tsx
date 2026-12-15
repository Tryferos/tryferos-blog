import { HeaderBlueprint } from '@/components/blueprint-drawing/HeaderBlueprint.shared';
import { Column } from '@/components/shared/Column';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Spacer } from '@/components/shared/Spacer';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { vocabularySheet } from '@/data/blueprint-sheets/vocabulary.sheet';
import { vocabularyHref } from '@/data/vocabulary.config';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { SectionListItem } from './components/SectionListItem';

export function VocabularyScreen() {
  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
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
              Knowing what to ask, guides the agent to what you imagine
            </p>
          </Reveal>
          <HeaderBlueprint sheet={vocabularySheet} className="w-md" />
        </div>
        <Spacer size="xl" />
        <Column render={<ol />} divided className="max-w-3xl">
          {vocabularySections.map(section => (
            <SectionListItem key={section.slug} section={section} />
          ))}
        </Column>
      </PageMain>
    </>
  );
}
