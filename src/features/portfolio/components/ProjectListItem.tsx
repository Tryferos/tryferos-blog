import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';

import { PreviewLink } from '@/components/shared/PreviewLink';
import { Badge } from '@/components/ui/Badge';
import { Item } from '@/components/ui/Item';
import type { Project } from '../types/project.types';

type Props = { project: Project };

export function ProjectListItem({ project }: Props) {
  const content = (
    <Item.Content>
      <Item.Title size="md">{project.name}</Item.Title>
      <Item.Description>{project.description}</Item.Description>
    </Item.Content>
  );

  if (project.href === undefined) {
    return (
      <li>
        <Item size="sm">
          {content}
          <Item.Actions>
            <Badge variant="secondary">Coming soon</Badge>
          </Item.Actions>
        </Item>
      </li>
    );
  }

  const isExternal = project.href.startsWith('http');
  const ArrowIcon = isExternal ? IconArrowUpRight : IconArrowRight;

  return (
    <li>
      <Item
        size="sm"
        render={
          <PreviewLink
            href={project.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
          />
        }
      >
        {content}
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
