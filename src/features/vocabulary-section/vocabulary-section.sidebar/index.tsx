import { IconHome } from '@tabler/icons-react';

import type { TermGroup } from '@/types/vocabulary.types';

import { SidebarNav } from './components/SidebarNav';
import { overviewSection } from './data/overview.section';

type Props = { groups: TermGroup[] };

export function VocabularySectionSidebar({ groups }: Props) {
  const links = [
    { ...overviewSection, icon: <IconHome aria-hidden /> },
    ...groups.map(({ slug, title, Icon, terms }) => ({
      id: slug,
      title,
      icon: <Icon aria-hidden />,
      count: terms.length,
    })),
  ];

  return <SidebarNav links={links} />;
}
