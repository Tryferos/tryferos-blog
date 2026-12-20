'use client';

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import { useIsMobile } from '@/hooks/useIsMobile';
import * as termModel from '@/models/term.model';
import type { SearchControls, SearchCopy } from '@/types/search.types';
import type { TermLink, TermSearchSection } from '@/types/vocabulary.types';

import { SearchDialog } from '../SearchDialog.shared';
import { TermPreview } from './TermPreview';
import { TermResult } from './TermResult';

const sections: TermSearchSection[] = vocabularySections.map(section => ({
  slug: section.slug,
  title: section.title,
  groups: termModel.searchGroups(section, sectionTermGroups[section.slug]),
}));

const allGroups = sections.flatMap(section => section.groups);

type Props = SearchControls & {
  copy: SearchCopy;
  activeSlug: string | null;
};

export default function TermSearchDialog({
  copy,
  activeSlug,
  ...controls
}: Props) {
  const isMobile = useIsMobile();
  const scope = sections.find(section => section.slug === activeSlug);

  return (
    <SearchDialog
      {...controls}
      copy={copy}
      groups={allGroups}
      scope={scope}
      getSearchText={termSearchText}
      renderResult={props => <TermResult {...props} isMobile={isMobile} />}
      renderPreview={props => <TermPreview {...props} />}
    />
  );
}

function termSearchText(groupTitle: string, link: TermLink) {
  return `${groupTitle} ${link.name} ${link.meaning}`;
}
