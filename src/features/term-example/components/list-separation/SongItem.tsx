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
        <div className="relative size-full">
          <Image
            src={cover}
            alt=""
            width={80}
            height={80}
            className="transition group-hover/item:blur-2xs group-hover/item:brightness-90 group-has-focus-visible/item:blur-2xs group-has-focus-visible/item:brightness-90"
          />
          <IconButton
            variant="overlay"
            size="icon-cover"
            tooltip={`Play ${title}`}
          >
            <IconPlayerPlayFilled />
          </IconButton>
        </div>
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
