import { IconHome } from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { SectionNav } from '@/components/section-nav/SectionNav.shared';
import { Column } from '@/components/shared/Column';
import type { TermGroup, VocabularySection } from '@/types/vocabulary.types';

import { areaHeadings } from '../data/area.headings';
import { overviewSection } from '../data/overview.section';
import { SearchTermsButton } from './components/SearchTermsButton';
import { SectionHeart } from './components/SectionHeart';

type Props = {
  section: VocabularySection;
  groups: TermGroup[];
  children?: ReactNode;
};

export function VocabularySectionSidebar({ section, groups, children }: Props) {
  const links = [
    { ...overviewSection, icon: <IconHome aria-hidden /> },
    ...groups.map(({ slug, title, Icon, terms }) => ({
      heading: areaHeadings[slug],
      id: slug,
      title,
      icon: <Icon aria-hidden />,
      count: terms.length,
    })),
  ];

  return (
    <aside
      aria-label="Term group navigation"
      className="shrink-0 max-lg:order-first lg:sticky-below-site-header lg:w-fit lg:max-w-80"
    >
      <Column gap="lg" className="lg:max-h-below-header">
        <SectionNav links={links} action={<SearchTermsButton />} />
        {children}
        <SectionHeart section={section} />
      </Column>
    </aside>
  );
}
