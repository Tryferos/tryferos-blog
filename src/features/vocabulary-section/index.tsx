import { Column } from '@/components/shared/Column';
import { BackLink } from '@/components/site-header/BackLink.shared';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { vocabularyHref } from '@/data/vocabulary.config';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import type { VocabularySection } from '@/types/vocabulary.types';
import { NoMatches } from './components/term-filter/NoMatches';
import { TermFilter } from './components/term-filter/TermFilter';
import { TermSearch } from './components/term-filter/TermSearch';
import { TermGroupSection } from './components/term-group-section/TermGroupSection';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import * as termIndexModel from './models/term-index.model';

type Props = { section: VocabularySection };

export function VocabularySectionScreen({ section }: Props) {
  const termGroups = sectionTermGroups[section.slug];
  const entries = termGroups.flatMap(group =>
    group.terms.map(term => termIndexModel.entry(group, term)),
  );

  return (
    <TermFilter entries={entries}>
      <SiteHeader
        backLink={<BackLink href={vocabularyHref} label="AI Vocabulary" />}
        search={<VocabularySearch />}
      />
      <PageMain>
        <header className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal part="header" className="min-w-0">
            <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
              {section.title} vocabulary
            </h1>
            <p className="mt-4 mb-8 text-lg leading-relaxed text-prose">
              {section.description} Each term has a printed plate and what it
              means. Hover a plate to copy a ready-made prompt line.
            </p>
            <TermSearch />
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
          <NoMatches />
        </Column>
      </PageMain>
    </TermFilter>
  );
}
