import Link from 'next/link';
import type { ReactNode } from 'react';

import { BrandMark } from '@/components/shared/BrandMark';
import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import { topics } from '@/data/topics/content.topics';
import { socialLinks } from '@/data/social.links';
import { blogDescription, blogHref, blogSection } from '@/data/blog.config';
import { siteHandle, siteName, siteSourceUrl } from '@/data/site.config';
import * as topicModel from '@/models/topic.model';

const footerLinkClass =
  'text-secondary-foreground underline-offset-4 hover:text-foreground hover:underline';

export function BlogLayoutFooter() {
  return (
    <footer className="bg-background">
      <Separator />
      <div className="mx-auto w-full max-w-page px-6">
        <Spacer size="xl" />
        <Row wrap gap="xl">
          <FooterBrand />
          <FooterNav id="footer-series" title="Series">
            {topics.map(topic => (
              <li key={topic.slug}>
                <Link
                  href={topicModel.sectionHref(topic)}
                  className={footerLinkClass}
                >
                  {topic.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href={blogHref} className={footerLinkClass}>
                All articles
              </Link>
            </li>
          </FooterNav>
          <FooterNav id="footer-project" title="Project">
            <li>
              <a href={siteSourceUrl} className={footerLinkClass}>
                Source on GitHub
              </a>
            </li>
          </FooterNav>
        </Row>
        <Spacer size="xl" />
        <FooterBottomBar />
        <Spacer size="lg" />
      </div>
    </footer>
  );
}

function FooterBrand() {
  return (
    <Column gap="md" className="flex-2 basis-70">
      <Row
        render={<Link href={blogHref} />}
        gap="sm"
        className="w-fit items-center"
      >
        <BrandMark className="size-7" />
        <span className="font-header font-semibold">
          {siteHandle}
          <span className="font-medium text-muted-foreground">
            {' '}
            / {blogSection}
          </span>
        </span>
      </Row>
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        {blogDescription}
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

type FooterNavProps = { id: string; title: string; children: ReactNode };

function FooterNav({ id, title, children }: FooterNavProps) {
  return (
    <nav aria-labelledby={id} className="flex-1 basis-50">
      <Eyebrow id={id}>{title}</Eyebrow>
      <Spacer size="md" />
      <div className="text-sm">
        <Column render={<ul />} gap="sm">
          {children}
        </Column>
      </div>
    </nav>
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
