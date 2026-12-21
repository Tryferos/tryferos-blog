'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { ScrollArea } from '@/components/ui/ScrollArea';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { SectionNavItem } from '@/types/section-nav.types';

import { SectionNavLink } from './SectionNavLink';

type Props = { links: SectionNavItem[]; action?: ReactNode };

export function SectionNav({ links, action }: Props) {
  const titleId = useId();
  const listRef = useRef<HTMLOListElement>(null);
  const activeId = useActiveSection(links);

  useEffect(() => {
    if (activeId === undefined) return;
    listRef.current
      ?.querySelector(`a[href="#${CSS.escape(activeId)}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  if (links.length === 0) return null;

  return (
    <nav
      aria-labelledby={titleId}
      className="flex min-h-0 flex-col max-lg:hidden"
    >
      <Row gap="sm" className="items-center justify-between">
        <Eyebrow id={titleId}>On this page</Eyebrow>
        {action}
      </Row>
      <Spacer size="md" />
      <ScrollArea scrollBarVisibility="hover" className="min-h-0">
        <Column render={<ol ref={listRef} />} gap="xs">
          {links.map((link, index) => (
            <li key={link.id}>
              {link.heading !== undefined && (
                <>
                  <Spacer size="md" />
                  <Eyebrow className="px-3">{link.heading}</Eyebrow>
                  <Spacer size="xs" />
                </>
              )}
              <SectionNavLink
                link={link}
                index={index}
                isActive={link.id === activeId}
              />
            </li>
          ))}
        </Column>
      </ScrollArea>
    </nav>
  );
}
