import { Column } from '@/components/shared/Column';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { vocabularyHref } from '@/data/vocabulary.config';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import type { VocabularySection } from '@/types/vocabulary.types';
import { TermGroupSection } from './components/term-group-section/TermGroupSection';
import { TermViewSwitch } from './components/TermViewSwitch';
import { TermViewTabs } from './components/TermViewTabs';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { VocabularySectionSidebar } from './vocabulary-section.sidebar';
import { overviewSection } from './vocabulary-section.sidebar/data/overview.section';

type Props = { section: VocabularySection };

export function VocabularySectionScreen({ section }: Props) {
  const termGroups = sectionTermGroups[section.slug];

  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
      <PageMain>
        <PageBreadcrumb
          crumbs={[
            { href: vocabularyHref, label: 'Technical-Agentic Vocabulary' },
          ]}
          current={section.title}
        />
        <header
          id={overviewSection.id}
          className="mt-6 grid scroll-mt-24 items-start gap-10 lg:grid-cols-2"
        >
          <Reveal part="header" className="min-w-0">
            <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
              {section.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-prose">
              {section.description}
            </p>
          </Reveal>
          <SectionIllustration section={section} isAnimated />
        </header>
        <TermViewTabs className="mt-18 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-24">
          <Column gap="2xl" className="min-w-0 flex-1">
            {termGroups.map((group, position) => (
              <TermGroupSection
                key={group.slug}
                section={section}
                group={group}
                position={position}
              />
            ))}
          </Column>
          <VocabularySectionSidebar groups={termGroups}>
            <TermViewSwitch />
          </VocabularySectionSidebar>
        </TermViewTabs>
      </PageMain>
    </>
  );
}
