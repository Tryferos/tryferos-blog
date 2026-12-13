import { LazyMotion, domAnimation } from 'motion/react';
import Image from 'next/image';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { ownerName, ownerRole } from '@/data/site.config';
import { ConnectBubble } from './components/ConnectBubble';
import { PreAiLink } from './components/PreAiLink';
import { ProfileLinks } from './components/ProfileLinks';
import { ProjectListItem } from './components/ProjectListItem';
import { SineSeparator } from './components/SineSeparator';
import { TasteComparison } from './components/taste-comparison/TasteComparison';
import { TasteConclusion } from './components/taste-comparison/TasteConclusion';
import { projects } from './data/portfolio.projects';
import avatar from './images/avatar.png';

export function PortfolioScreen() {
  return (
    <LazyMotion features={domAnimation}>
      <header className="mx-auto w-full max-w-page px-6">
        <Row gap="md" className="h-18 items-center justify-end">
          <ThemeToggle />
          <PreAiLink />
        </Row>
      </header>
      <PageMain className="max-w-xl pt-6">
        <Column className="min-h-portfolio-fold">
          <Column
            render={<Reveal part="header" render={<header />} />}
            gap="sm"
            className="items-center text-center"
          >
            <Image
              src={avatar}
              alt={ownerName}
              priority
              sizes="96px"
              className="mb-3 size-24 rounded-full ring-4 ring-muted"
            />
            <h1 className="text-3xl font-semibold">{ownerName}</h1>
            <p className="text-lg text-muted-foreground">{ownerRole}</p>
            <div className="relative mt-3">
              <ProfileLinks />
              <div className="absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 sm:block">
                <ConnectBubble />
              </div>
            </div>
          </Column>
          <Reveal
            part="section"
            position={0}
            render={<section />}
            aria-labelledby="projects"
            className="mt-16"
          >
            <Eyebrow id="projects" className="mb-3 px-3">
              Post-AI Content
            </Eyebrow>
            <Column render={<ul />} gap="xs">
              {projects
                .filter(project => project.isShown)
                .map(project => (
                  <ProjectListItem key={project.name} project={project} />
                ))}
            </Column>
          </Reveal>
          <SineSeparator />
          <TasteComparison />
        </Column>
        <TasteConclusion />
      </PageMain>
    </LazyMotion>
  );
}
