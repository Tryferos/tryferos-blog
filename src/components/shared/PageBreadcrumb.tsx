import Link from 'next/link';
import { Fragment } from 'react';

import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ownerName } from '@/data/site.config';

type Props = {
  crumbs?: { href: string; label: string }[];
  current?: string;
};

export function PageBreadcrumb({ crumbs = [], current }: Props) {
  const trail = [{ href: '/', label: ownerName }, ...crumbs];
  const hasCurrent = current !== undefined;
  return (
    <Breadcrumb>
      <Breadcrumb.List>
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          const isAccent = isLast && !hasCurrent;
          return (
            <Fragment key={crumb.href}>
              {index > 0 && <Breadcrumb.Separator />}
              <Breadcrumb.Item>
                <Breadcrumb.Link
                  render={<Link href={crumb.href} />}
                  variant={isAccent ? 'accent' : 'default'}
                >
                  {crumb.label}
                </Breadcrumb.Link>
              </Breadcrumb.Item>
            </Fragment>
          );
        })}
        {hasCurrent && (
          <>
            <Breadcrumb.Separator />
            <Breadcrumb.Item>
              <Breadcrumb.Page>{current}</Breadcrumb.Page>
            </Breadcrumb.Item>
          </>
        )}
      </Breadcrumb.List>
    </Breadcrumb>
  );
}
