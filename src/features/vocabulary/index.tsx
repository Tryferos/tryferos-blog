import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { vocabularyHref } from '@/data/vocabulary.config';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { SectionListItem } from './components/SectionListItem';

export function VocabularyScreen() {
  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
      <PageMain>
        <Reveal part="header" render={<header />} className="mb-14 max-w-2xl">
          <PageBreadcrumb current="AI Vocabulary" />
          <h1 className="mt-6 text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            AI Vocabulary
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-prose">
            The words that get you a precise result out of a model, one field at
            a time.
          </p>
        </Reveal>
        <Reveal
          part="section"
          position={0}
          render={<ol />}
          className="grid gap-x-9 gap-y-12 sm:grid-cols-2"
        >
          {vocabularySections.map(section => (
            <SectionListItem key={section.slug} section={section} />
          ))}
        </Reveal>
      </PageMain>
    </>
  );
}
