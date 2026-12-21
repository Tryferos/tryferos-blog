'use client';

import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import NextLink from 'next/link';
import type { MouseEvent } from 'react';

import { PreviewLink } from '@/components/shared/PreviewLink';
import { Badge } from '@/components/ui/Badge';
import { Item } from '@/components/ui/Item';
import { ProjectMascot } from '@/components/project-mascot/ProjectMascot.shared';
import { useProjectMascotMood } from '@/hooks/useProjectMascotMood';
import type { Project } from '../../types/project.types';
import type { MascotPartProps } from '@/types/project-mascot.types';

type Props = {
  project: Project;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function ProjectListItem({ project, onNavigate }: Props) {
  const isReleased = project.href !== undefined;
  const { mood, handlers } = useProjectMascotMood(project.mascot, isReleased);
  if (project.href === undefined) {
    return (
      <li>
        <Item size="sm" {...handlers}>
          <ProjectListItemContent project={project} mood={mood} />
          <Item.Actions>
            <Badge variant="secondary">Coming soon</Badge>
          </Item.Actions>
        </Item>
      </li>
    );
  }

  const isExternal = project.href.startsWith('http');
  const Link = project.preview === false ? NextLink : PreviewLink;
  const ArrowIcon = isExternal ? IconArrowUpRight : IconArrowRight;

  return (
    <li>
      <Item
        size="sm"
        {...handlers}
        render={
          <Link
            href={project.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            onClick={onNavigate}
          />
        }
      >
        <ProjectListItemContent project={project} mood={mood} />
        <Item.Actions>
          <ArrowIcon
            aria-hidden
            className="size-4 text-muted-foreground group-hover/item:text-foreground"
          />
        </Item.Actions>
      </Item>
    </li>
  );
}

type ProjectListItemContentProps = MascotPartProps & { project: Project };

function ProjectListItemContent({
  project,
  mood,
}: ProjectListItemContentProps) {
  return (
    <>
      <Item.Media className="size-10">
        <ProjectMascot kind={project.mascot} mood={mood} />
      </Item.Media>
      <Item.Content>
        <Item.Title size="md-static">{project.name}</Item.Title>
        <Item.Description>{project.description}</Item.Description>
      </Item.Content>
    </>
  );
}
