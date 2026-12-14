'use client';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Spacer } from '@/components/shared/Spacer';
import { useActiveSection } from '@/hooks/useActiveSection';

import type { SidebarLinkItem } from '../types/sidebar-link.types';
import { SidebarLink } from './SidebarLink';

type Props = { links: SidebarLinkItem[] };

export function SidebarNav({ links }: Props) {
  const activeId = useActiveSection(links);

  return (
    <nav aria-labelledby="term-groups-title" className="max-lg:hidden">
      <Eyebrow id="term-groups-title">On this page</Eyebrow>
      <Spacer size="md" />
      <Column render={<ol />} gap="xs">
        {links.map(link => (
          <li key={link.id}>
            <SidebarLink link={link} isActive={link.id === activeId} />
          </li>
        ))}
      </Column>
    </nav>
  );
}
