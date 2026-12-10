import { LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';

import { Column } from '@/components/shared/Column';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { headerReveal, sectionReveal } from '@/data/motion.tokens';
import { ownerName, ownerRole } from '@/data/site.config';
import { EraSwitch } from './components/EraSwitch';
import { ProfileLinks } from './components/ProfileLinks';
import { ProjectListItem } from './components/ProjectListItem';
import { projects } from './data/portfolio.projects';
import avatar from './images/avatar.png';

export function PortfolioScreen() {
  return (
    <LazyMotion features={domAnimation}>
      <header className="mx-auto w-full max-w-page px-6">
        <Row className="h-18 items-center justify-end">
          <ThemeToggle />
        </Row>
      </header>
      <PageMain className="max-w-xl pt-6">
        <Column
          render={<m.header {...headerReveal} />}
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
          <div className="mt-3">
            <ProfileLinks />
          </div>
        </Column>
        <m.section
          {...sectionReveal}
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
        </m.section>
        <div className="mt-16">
          <EraSwitch />
        </div>
      </PageMain>
    </LazyMotion>
  );
}
