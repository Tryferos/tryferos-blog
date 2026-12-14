'use client';

import { Column } from '@/components/shared/Column';
import { ProjectListItem } from './ProjectListItem';
import { projects } from '../../data/portfolio.projects';
import { useDelayedNavigation } from '../../hooks/useDelayedNavigation';

export function ProjectList() {
  const navigateAfterDelay = useDelayedNavigation();

  return (
    <Column render={<ul />} gap="xs">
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
