import Link from 'next/link';

import { BrandMark } from '@/components/shared/BrandMark';
import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { siteHandle } from '@/data/site.config';
import { socialLinks } from '@/data/social.links';

type Props = { homeHref: string; section: string; description: string };

export function FooterBrand({ homeHref, section, description }: Props) {
  return (
    <Column gap="md" className="flex-2 basis-70">
      <Row
        render={<Link href={homeHref} />}
        gap="sm"
        className="w-fit items-center"
      >
        <BrandMark className="size-7" />
        <span className="font-header font-semibold">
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

function SocialLinks() {
  return (
    <Row render={<ul />} gap="xs" className="-ml-2.5">
      {socialLinks.map(link => (
        <li key={link.href}>
          <Link
            href={link.href}
            aria-label={link.label}
            target="_blank"
            className="flex size-11 items-center justify-center rounded-lg text-secondary-foreground hover:bg-accent hover:text-foreground"
          >
            <link.icon aria-hidden className="size-5" />
          </Link>
        </li>
      ))}
    </Row>
  );
}
