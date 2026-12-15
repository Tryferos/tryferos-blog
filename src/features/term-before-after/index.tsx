import { IconArrowLeft } from '@tabler/icons-react';

import { CopySnippet } from '@/components/shared/CopySnippet';
import { Link } from '@/components/shared/Link';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { vocabularyHref } from '@/data/vocabulary.config';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  BeforeAfter,
  Term,
  TermGroup,
  VocabularySection,
} from '@/types/vocabulary.types';

import { BeforeAfterCompare } from './components/BeforeAfterCompare';

type Props = {
  section: VocabularySection;
  group: TermGroup;
  term: Term;
  beforeAfter: BeforeAfter;
};

export function TermBeforeAfterScreen({
  section,
  group,
  term,
  beforeAfter,
}: Props) {
  const sectionHref = vocabularySectionModel.href(section);
  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
      <PageMain>
        <PageBreadcrumb
          crumbs={[
            { href: vocabularyHref, label: 'AI Vocabulary' },
            { href: sectionHref, label: section.title },
          ]}
          current={term.name}
        />
        <Spacer size="lg" />
        <Reveal part="header" className="max-w-2xl">
          <p className="text-sm text-muted-foreground">
            {group.title} · Before and after
          </p>
          <Spacer size="xs" />
          <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            {term.name}
          </h1>
          <Spacer size="md" />
          <p className="text-lg leading-relaxed text-prose">{term.meaning}</p>
        </Reveal>
        <Spacer size="xl" />
        <BeforeAfterCompare beforeAfter={beforeAfter} termName={term.name} />
        <Spacer size="sm" />
        <p className="text-sm text-muted-foreground">{beforeAfter.caption}</p>
        <Spacer size="xl" />
        <div className="max-w-2xl">
          <CopySnippet
            title="The words in the prompt"
            text={beforeAfter.prompt}
          />
        </div>
        <Spacer size="xl" />
        <Link
          href={`${sectionHref}#${termModel.id(group, term)}`}
          variant="ghost"
          className="-ml-2.5"
        >
          <IconArrowLeft />
          Back to {section.title.toLowerCase()}
        </Link>
      </PageMain>
    </>
  );
}
