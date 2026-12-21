'use client';

import { Column } from '@/components/shared/Column';
import { useVisitKey } from '@/hooks/useVisitKey';
import { ProjectListItem } from './ProjectListItem';
import { projects } from '../../data/portfolio.projects';
import { useDelayedNavigation } from '../../hooks/useDelayedNavigation';

export function ProjectList() {
  const visitKey = useVisitKey();
  const navigateAfterDelay = useDelayedNavigation();

  return (
    <Column key={visitKey} render={<ul />} gap="xs">
      {projects
        .filter(project => project.isShown)
        .map(project => (
          <ProjectListItem
            key={project.name}
            project={project}
            onNavigate={navigateAfterDelay}
          />
        ))}
    </Column>
  );
}
