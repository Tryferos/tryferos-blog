import type { ReactNode } from 'react';

import { BlogLayoutFooter } from './blog-layout.footer';
import { BlogLayoutHeader } from './blog-layout.header';

type Props = { children: ReactNode };

export function BlogLayout({ children }: Props) {
  return (
    <>
      <BlogLayoutHeader />
      {children}
      <BlogLayoutFooter />
    </>
  );
}
