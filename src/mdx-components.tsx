import { IconChevronsRight } from '@tabler/icons-react';
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { ComponentProps } from 'react';

import { Column } from '@/components/shared/Column';
import { InlineCode } from '@/components/shared/InlineCode';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import { Table } from '@/components/ui/Table';

const linkClasses =
  'text-link underline decoration-link/40 underline-offset-4 transition-colors hover:decoration-link';

const components: MDXComponents = {
  h3: ({ children, ...props }: ComponentProps<'h3'>) => (
    <>
      <Spacer size="lg" />
      <h3
        className="scroll-mt-24 text-xl font-semibold text-foreground"
        {...props}
      >
        {children}
      </h3>
      <Spacer size="xs" />
    </>
  ),
  p: (props: ComponentProps<'p'>) => <p className="my-5" {...props} />,
  a: ({ href = '', children, ...props }: ComponentProps<'a'>) =>
    href.startsWith('/') ? (
      <Link href={href} className={linkClasses} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} className={linkClasses} {...props}>
        {children}
      </a>
    ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <Column render={<ul {...props} />} gap="sm" className="my-5" />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <Column render={<ol {...props} />} gap="sm" className="my-5" />
  ),
  li: ({ children, ...props }: ComponentProps<'li'>) => (
    <li
      className="pl-1 [ol>&]:ml-6 [ol>&]:list-decimal [ol>&]:marker:text-primary [ul>&]:pl-0"
      {...props}
    >
      <Row gap="sm" className="items-start">
        <span
          aria-hidden
          className="hidden h-lh shrink-0 items-center [ul>li_&]:flex"
        >
          <IconChevronsRight className="size-4.5 text-primary" />
        </span>
        <div className="min-w-0 flex-1">{children}</div>
      </Row>
    </li>
  ),
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      className="my-6 border-l-2 border-primary pl-5 text-muted-foreground italic"
      {...props}
    />
  ),
  hr: () => <Separator className="my-12" />,
  code: InlineCode,
  table: (props: ComponentProps<'table'>) => (
    <div className="my-6">
      <Table {...props} />
    </div>
  ),
  thead: Table.Header,
  tbody: Table.Body,
  tr: Table.Row,
  th: Table.Head,
  td: Table.Cell,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
