import { IconPlayerPlayFilled } from '@tabler/icons-react';
import Image from 'next/image';

import { IconButton } from '@/components/shared/IconButton';
import { Item } from '@/components/ui/Item';

type Props = {
  title: string;
  artist: string;
  duration: string;
  cover: string;
  variant: 'outline' | 'muted' | 'plain';
};

export function SongItem({ title, artist, duration, cover, variant }: Props) {
  return (
    <Item render={<li />} variant={variant} interactive>
      <Item.Media variant="image">
        <Image src={cover} alt="" width={80} height={80} />
      </Item.Media>
      <Item.Content>
        <Item.Title>{title}</Item.Title>
        <Item.Description>
          {artist} · <span className="tabular-nums">{duration}</span>
        </Item.Description>
      </Item.Content>
      <Item.Actions>
        <IconButton variant="ghost" size="icon-sm" tooltip={`Play ${title}`}>
          <IconPlayerPlayFilled />
        </IconButton>
      </Item.Actions>
    </Item>
  );
}
