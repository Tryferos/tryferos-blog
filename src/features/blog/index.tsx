import { Column } from '@/components/shared/Column';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import { topics } from '@/data/topics/content.topics';

import { AgentBrands } from './components/AgentBrands';
import { HeaderActions } from './components/header-actions/HeaderActions';
import { TopicSection } from './components/topic-section/TopicSection';

export function BlogScreen() {
  return (
    <PageMain>
      <Reveal part="header" render={<header />} className="mb-18 max-w-2xl">
        <PageBreadcrumb current="Articles" />
        <h1 className="mt-6 text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
          The perfect TS codebase
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-prose">
          What I’ve learned getting AI agents to write code that fits{' '}
          <span className="text-link">my</span> codebase. Make sure you adapt
          lessons learned to your style.
        </p>
        <Row gap="md" wrap className="mt-8 items-center">
          <HeaderActions />
          <Separator variant="strong" className="data-horizontal:w-2" />
          <AgentBrands />
        </Row>
      </Reveal>
      <Column gap="2xl">
        {topics.map((topic, position) => (
          <TopicSection key={topic.slug} topic={topic} position={position} />
        ))}
      </Column>
    </PageMain>
  );
}
