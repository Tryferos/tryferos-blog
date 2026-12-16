import { SiteFooter } from '@/components/site-footer/SiteFooter.shared';
import {
  vocabularyDescription,
  vocabularyHref,
  vocabularySection,
} from '@/data/vocabulary.config';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { FooterNavGroup } from '@/types/site-footer.types';

const sectionsNavGroup: FooterNavGroup = {
  title: 'Sections',
  links: [
    ...vocabularySections.map(section => ({
      href: vocabularySectionModel.href(section),
      label: section.title,
    })),
    { href: vocabularyHref, label: 'All sections' },
  ],
};

export function VocabularyLayoutFooter() {
  return (
    <SiteFooter
      homeHref={vocabularyHref}
      section={vocabularySection}
      description={vocabularyDescription}
      navGroups={[sectionsNavGroup]}
    />
  );
}
