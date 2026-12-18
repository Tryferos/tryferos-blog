'use client';

import { type ReactNode, useId } from 'react';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { SectionNavItem } from '@/types/section-nav.types';

import { SectionNavLink } from './SectionNavLink';

type Props = { links: SectionNavItem[]; action?: ReactNode };

export function SectionNav({ links, action }: Props) {
  const titleId = useId();
  const activeId = useActiveSection(links);
  if (links.length === 0) return null;

  return (
    <nav aria-labelledby={titleId} className="max-lg:hidden">
      <Row gap="sm" className="items-center justify-between">
        <Eyebrow id={titleId}>On this page</Eyebrow>
        {action}
      </Row>
      <Spacer size="md" />
      <Column render={<ol />} gap="xs">
        {links.map(link => (
          <li key={link.id}>
            <SectionNavLink link={link} isActive={link.id === activeId} />
          </li>
        ))}
      </Column>
    </nav>
  );
}
