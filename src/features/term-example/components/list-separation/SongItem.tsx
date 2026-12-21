import { IconMusic } from '@tabler/icons-react';

import { Item } from '@/components/ui/Item';

type Props = {
  title: string;
  artist: string;
  duration: string;
  variant: 'outline' | 'muted' | 'plain';
};

export function SongItem({ title, artist, duration, variant }: Props) {
  return (
    <Item render={<li />} variant={variant}>
      <Item.Media variant="tile">
        <IconMusic />
      </Item.Media>
      <Item.Content>
        <Item.Title>{title}</Item.Title>
        <Item.Description>{artist}</Item.Description>
      </Item.Content>
      <Item.Actions>
        <span className="text-muted-foreground tabular-nums">{duration}</span>
      </Item.Actions>
    </Item>
  );
}
