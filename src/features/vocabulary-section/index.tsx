import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Spacer } from '@/components/shared/Spacer';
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
      <SiteHeader
        homeHref={vocabularyHref}
        search={<VocabularySearch section={section} />}
      />
      <PageMain>
        <PageBreadcrumb
          crumbs={[{ href: vocabularyHref, label: 'AI Vocabulary' }]}
          current={section.title}
        />
        <Spacer size="lg" />
        <Grid
          render={<header id={overviewSection.id} />}
          gap="lg"
          className="scroll-mt-24 items-start lg:grid-cols-2"
        >
          <Reveal part="header" className="min-w-0">
            <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
              {section.title}
            </h1>
            <Spacer size="md" />
            <p className="text-lg leading-relaxed text-prose">
              {section.description}
            </p>
          </Reveal>
          <SectionIllustration section={section} isAnimated />
        </Grid>
        <Spacer size="2xl" />
        <TermViewTabs className="lg:flex-row lg:items-start lg:justify-between">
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
