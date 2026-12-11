'use client';

import { useActiveSection } from '@/hooks/useActiveSection';

import type { SidebarLinkItem } from '../types/sidebar-link.types';
import { SidebarLink } from './SidebarLink';

type Props = { links: SidebarLinkItem[] };

export function SidebarNav({ links }: Props) {
  const activeId = useActiveSection(links);

  return (
    <nav
      aria-label="Term groups"
      className="shrink-0 max-lg:hidden lg:w-56 lg:sticky-below-site-header"
    >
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
