'use client';

import { usePathname } from 'next/navigation';

import { BackLink } from '@/components/site-header/BackLink.shared';
import { blogHref } from '@/data/blog.config';
import { ownerName } from '@/data/site.config';

export function BlogBackLink() {
  const pathname = usePathname();
  const isBlogIndex = pathname === blogHref;

  return isBlogIndex ? (
    <BackLink href="/" label={ownerName} />
  ) : (
    <BackLink href={blogHref} label="Blog" />
  );
}
