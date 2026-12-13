'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';

import { HoverCard } from '@/components/ui/HoverCard';
import {
  pagePreviewCloseDelayMilliseconds,
  pagePreviewOpenDelayMilliseconds,
} from '@/data/motion.tokens';

type Props = ComponentProps<typeof NextLink> & { href: string };

export function PreviewLink({ href, ...props }: Props) {
  return (
    <HoverCard>
      <HoverCard.Trigger
        delay={pagePreviewOpenDelayMilliseconds}
        closeDelay={pagePreviewCloseDelayMilliseconds}
        render={<NextLink href={href} {...props} />}
      />
      <HoverCard.Content
        size="page"
        side="right"
        sideOffset={12}
        align="center"
        alignOffset={0}
        keepMounted
      >
        <iframe
          src={href}
          title={`Preview of ${href}`}
          sandbox="allow-scripts"
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none h-200 w-320 origin-top-left scale-25"
        />
      </HoverCard.Content>
    </HoverCard>
  );
}
