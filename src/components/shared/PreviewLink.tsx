'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';

import { HoverCard } from '@/components/ui/HoverCard';

type Props = ComponentProps<typeof NextLink> & { href: string };

export function PreviewLink({ href, ...props }: Props) {
  return (
    <HoverCard>
      <HoverCard.Trigger render={<NextLink href={href} {...props} />} />
      <HoverCard.Content size="page" keepMounted>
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
