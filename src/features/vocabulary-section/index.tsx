import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Spacer } from '@/components/shared/Spacer';
import { vocabularyHref } from '@/data/vocabulary.config';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import type { VocabularySection } from '@/types/vocabulary.types';

import { SectionHeader } from './components/SectionHeader';
import { TermGroupList } from './components/term-group-section/TermGroupList';
import { TermViewSwitch } from './components/TermViewSwitch';
import { TermViewTabs } from './components/TermViewTabs';
import { VocabularySectionSidebar } from './vocabulary-section.sidebar';

type Props = { section: VocabularySection };

export function VocabularySectionScreen({ section }: Props) {
  const termGroups = sectionTermGroups[section.slug];

  return (
    <PageMain>
      <PageBreadcrumb
        crumbs={[{ href: vocabularyHref, label: 'AI Vocabulary' }]}
        current={section.title}
      />
      <Spacer size="lg" />
      <SectionHeader section={section} />
      <Spacer size="2xl" />
      <TermViewTabs className="lg:flex-row lg:items-start lg:justify-between">
        <TermGroupList section={section} groups={termGroups} />
        <VocabularySectionSidebar groups={termGroups}>
          <TermViewSwitch />
        </VocabularySectionSidebar>
      </TermViewTabs>
    </PageMain>
  );
}
