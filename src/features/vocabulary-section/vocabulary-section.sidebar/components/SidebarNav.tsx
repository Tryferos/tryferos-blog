'use client';

import { Eyebrow } from '@/components/shared/Eyebrow';
import { useActiveSection } from '@/hooks/useActiveSection';

import type { SidebarLinkItem } from '../types/sidebar-link.types';
import { SidebarLink } from './SidebarLink';

type Props = { links: SidebarLinkItem[] };

export function SidebarNav({ links }: Props) {
  const activeId = useActiveSection(links);

  return (
    <nav aria-labelledby="term-groups-title" className="max-lg:hidden">
      <Eyebrow id="term-groups-title" className="mb-3.5">
        On this page
      </Eyebrow>
      <ol className="flex flex-col gap-0.5">
        {links.map(link => (
          <li key={link.id}>
            <SidebarLink link={link} isActive={link.id === activeId} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
