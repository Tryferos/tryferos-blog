'use client';

import { useState } from 'react';

import { Link } from '@/components/shared/Link';
import { Row } from '@/components/shared/Row';
import { Tooltip } from '@/components/ui/Tooltip';
import { portfolioLinks } from '../data/portfolio.links';

export function ProfileLinks() {
  const [activeHref, setActiveHref] = useState<string>();

  return (
    <Row render={<ul />} gap="xs" className="justify-center">
      {portfolioLinks.map(link => (
        <li key={link.href}>
          <Tooltip>
            <Tooltip.Trigger
              render={
                <Link
                  href={link.href}
                  prefetch={false}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  variant="subtle"
                  size="icon-lg"
                  onPointerEnter={() => {
                    setActiveHref(link.href);
                  }}
                  onPointerLeave={() => {
                    setActiveHref(undefined);
                  }}
                  onFocus={() => {
                    setActiveHref(link.href);
                  }}
                  onBlur={() => {
                    setActiveHref(undefined);
                  }}
                />
              }
            >
              <link.icon isActive={activeHref === link.href} />
            </Tooltip.Trigger>
            <Tooltip.Content>{link.label}</Tooltip.Content>
          </Tooltip>
        </li>
      ))}
    </Row>
  );
}
