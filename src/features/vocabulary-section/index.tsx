import { Column } from '@/components/shared/Column';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { vocabularyHref } from '@/data/vocabulary.config';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import type { VocabularySection } from '@/types/vocabulary.types';
import { TermGroupSection } from './components/TermGroupSection';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';

type Props = { section: VocabularySection };

export function VocabularySectionScreen({ section }: Props) {
  const termGroups = sectionTermGroups[section.slug];

  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
      <PageMain>
        <PageBreadcrumb
          crumbs={[{ href: vocabularyHref, label: 'AI Vocabulary' }]}
          current={section.title}
        />
        <header className="mt-6 grid items-center gap-10 lg:grid-cols-2">
          <Reveal part="header" className="min-w-0">
            <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
              {section.title} vocabulary
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-prose">
              {section.description} Each term has a printed plate and what it
              means. Hover a plate to copy a ready-made prompt line.
            </p>
          </Reveal>
          <SectionIllustration section={section} isAnimated />
        </header>
        <Column gap="2xl" className="mt-18">
          {termGroups.map((group, position) => (
            <TermGroupSection
              key={group.slug}
              group={group}
              position={position}
            />
          ))}
        </Column>
      </PageMain>
    </>
  );
}
