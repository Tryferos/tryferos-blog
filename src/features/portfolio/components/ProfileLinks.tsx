'use client';

import { Link } from '@/components/shared/Link';
import { Row } from '@/components/shared/Row';
import { Tooltip } from '@/components/ui/Tooltip';
import { portfolioLinks } from '../data/portfolio.links';

export function ProfileLinks() {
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
                />
              }
            >
              <link.icon aria-hidden className="size-5" />
            </Tooltip.Trigger>
            <Tooltip.Content>{link.label}</Tooltip.Content>
          </Tooltip>
        </li>
      ))}
    </Row>
  );
}
