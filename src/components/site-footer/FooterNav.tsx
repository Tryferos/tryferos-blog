import Link from 'next/link';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Spacer } from '@/components/shared/Spacer';
import type { FooterNavGroup } from '@/types/site-footer.types';

const footerLinkClass =
  'text-secondary-foreground underline-offset-4 hover:text-foreground hover:underline';

type Props = { group: FooterNavGroup };

export function FooterNav({ group }: Props) {
  const id = `footer-${group.title.toLowerCase()}`;
  return (
    <nav aria-labelledby={id} className="flex-1 basis-50">
      <Eyebrow id={id} className="tactile-engraved">
        {group.title}
      </Eyebrow>
      <Spacer size="md" />
      <div className="text-sm">
        <Column render={<ul />} gap="sm">
          {group.links.map(link => (
            <li key={link.href}>
              <Link href={link.href} className={footerLinkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </Column>
      </div>
    </nav>
  );
}
