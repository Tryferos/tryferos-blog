import Link from 'next/link';

import { BrandMark } from '@/components/shared/BrandMark';
import { Row } from '@/components/shared/Row';
import { siteHandle } from '@/data/site.config';

type Props = { href: string };

export function SiteLogo({ href }: Props) {
  return (
    <Row
      render={<Link href={href} />}
      gap="sm"
      className="shrink-0 items-center"
    >
      <BrandMark />
      <span className="font-header text-lg font-semibold tracking-tight">
        {siteHandle}
      </span>
    </Row>
  );
}
