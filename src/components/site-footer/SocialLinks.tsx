'use client';

import type { CSSProperties } from 'react';

import { Link } from '@/components/shared/Link';
import { Row } from '@/components/shared/Row';
import { Tooltip } from '@/components/ui/Tooltip';
import { sceneMotion } from '@/data/motion.tokens';
import { socialLinks } from '@/data/social.links';

const keyStyle: CSSProperties & Record<'--key-travel', string> = {
  '--key-travel': `${String(sceneMotion.press.travelPixels)}px`,
};

export function SocialLinks() {
  return (
    <Row render={<ul />} gap="sm" style={keyStyle}>
      {socialLinks.map(link => (
        <li key={link.href}>
          <Tooltip>
            <Tooltip.Trigger
              render={
                <Link
                  href={link.href}
                  variant="playback"
                  size="icon-field"
                  aria-label={link.label}
                  target="_blank"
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
