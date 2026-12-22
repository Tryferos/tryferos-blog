import Link from 'next/link';

import { BrandMark } from '@/components/shared/BrandMark';
import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { siteHandle } from '@/data/site.config';

import { SocialLinks } from './SocialLinks';

type Props = { homeHref: string; section: string; description: string };

export function FooterBrand({ homeHref, section, description }: Props) {
  return (
    <Column gap="md" className="flex-2 basis-70">
      <Row
        render={<Link href={homeHref} />}
        gap="sm"
        className="w-fit items-center"
      >
        <span className="tactile-badge">
          <BrandMark className="size-7" />
        </span>
        <span className="font-header font-semibold tactile-engraved">
          {siteHandle}
          <span className="font-medium text-muted-foreground">
            {' '}
            / {section}
          </span>
        </span>
      </Row>
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <SocialLinks />
    </Column>
  );
}
