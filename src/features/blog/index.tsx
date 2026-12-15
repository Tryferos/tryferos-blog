import { HeaderBlueprint } from '@/components/blueprint-drawing/HeaderBlueprint.shared';
import { Column } from '@/components/shared/Column';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import { blogSheet } from '@/data/blueprint-sheets/blog.sheet';
import { topics } from '@/data/topics/content.topics';

import { AgentBrands } from './components/AgentBrands';
import { HeaderActions } from './components/header-actions/HeaderActions';
import { TopicSection } from './components/topic-section/TopicSection';

export function BlogScreen() {
  return (
    <PageMain>
      <div className="relative isolate">
        <Reveal part="header" render={<header />} className="max-w-2xl">
          <PageBreadcrumb current="Articles" />
          <Spacer size="lg" />
          <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            The perfect TS codebase
          </h1>
          <Spacer size="md" />
          <p className="text-lg leading-relaxed text-prose">
            What I’ve learned getting AI agents to write code that fits{' '}
            <span className="text-link">my</span> codebase. Make sure you adapt
            lessons learned to your style.
          </p>
          <Spacer size="lg" />
          <Row gap="md" wrap className="items-center">
            <HeaderActions />
            <Separator variant="strong" className="data-horizontal:w-2" />
            <AgentBrands />
          </Row>
        </Reveal>
        <HeaderBlueprint
          sheet={blogSheet}
          className="-right-4 mask-l-from-55% mask-l-to-82%"
        />
      </div>
      <Spacer size="2xl" />
      <Column gap="2xl" className="max-w-3xl">
        {topics.map((topic, position) => (
          <TopicSection key={topic.slug} topic={topic} position={position} />
        ))}
      </Column>
    </PageMain>
  );
}
