import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import { siteName, siteSourceUrl } from '@/data/site.config';
import type { FooterNavGroup } from '@/types/site-footer.types';

import { FooterBrand } from './FooterBrand';
import { FooterNav } from './FooterNav';

const projectNavGroup: FooterNavGroup = {
  title: 'Project',
  links: [{ href: siteSourceUrl, label: 'Source on GitHub' }],
};

type Props = {
  homeHref: string;
  section: string;
  description: string;
  navGroups: FooterNavGroup[];
};

export function SiteFooter({
  homeHref,
  section,
  description,
  navGroups,
}: Props) {
  return (
    <footer className="bg-background">
      <Separator />
      <div className="mx-auto w-full max-w-page px-6">
        <Spacer size="xl" />
        <Row wrap gap="xl">
          <FooterBrand
            homeHref={homeHref}
            section={section}
            description={description}
          />
          {[...navGroups, projectNavGroup].map(group => (
            <FooterNav key={group.title} group={group} />
          ))}
        </Row>
        <Spacer size="xl" />
        <FooterBottomBar />
        <Spacer size="lg" />
      </div>
    </footer>
  );
}

function FooterBottomBar() {
  return (
    <div className="text-sm text-muted-foreground">
      <Column gap="md">
        <Separator />
        <Row wrap gap="md" className="justify-between">
          <span>© {siteName}</span>
          <a
            href="#top"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to top
          </a>
        </Row>
      </Column>
    </div>
  );
}
