import { LazyMotion, domAnimation } from 'motion/react';
import Image from 'next/image';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/theme-toggle/ThemeToggle';
import { ownerName, ownerRole } from '@/data/site.config';
import { ConnectBubble } from './components/ConnectBubble';
import { ContactLink } from './components/ContactLink';
import { PreAiLink } from './components/PreAiLink';
import { ProfileLinks } from './components/ProfileLinks';
import { ProjectList } from './components/project-list/ProjectList';
import { PortfolioIllustrations } from './portfolio.illustrations';
import avatar from './images/avatar.png';

export function PortfolioScreen() {
  return (
    <LazyMotion features={domAnimation}>
      <Column className="min-h-dvh w-full overflow-clip">
        <header className="mx-auto w-full max-w-page px-6">
          <Row gap="md" className="h-18 items-center justify-end">
            <ThemeToggle />
            <PreAiLink />
          </Row>
        </header>
        <PageMain topSpace="lg" className="relative isolate max-w-xl">
          <PortfolioIllustrations />
          <Column gap="2xl">
            <Column
              render={<Reveal part="header" render={<header />} />}
              gap="md"
              className="items-center text-center"
            >
              <Image
                src={avatar}
                alt={ownerName}
                priority
                sizes="96px"
                className="size-24 rounded-full ring-4 ring-muted"
              />
              <Column gap="sm">
                <h1 className="text-3xl font-semibold">{ownerName}</h1>
                <p className="text-lg text-muted-foreground">{ownerRole}</p>
              </Column>
              <div className="relative">
                <ProfileLinks />
                <div className="absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 sm:block">
                  <ConnectBubble />
                </div>
              </div>
              <ContactLink />
            </Column>
            <Column
              render={
                <Reveal part="section" position={0} render={<section />} />
              }
              gap="sm"
              aria-labelledby="projects"
            >
              <Eyebrow id="projects" className="px-3">
                Post-AI Content
              </Eyebrow>
              <ProjectList />
            </Column>
          </Column>
        </PageMain>
      </Column>
    </LazyMotion>
  );
}
