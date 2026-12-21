import { IconPlayerPlayFilled } from '@tabler/icons-react';
import Image from 'next/image';

import { IconButton } from '@/components/shared/IconButton';
import { Item } from '@/components/ui/Item';

type Props = {
  position: number;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  variant: 'outline' | 'muted' | 'plain';
};

export function SongItem({
  position,
  title,
  artist,
  duration,
  cover,
  variant,
}: Props) {
  return (
    <Item render={<li />} variant={variant} interactive>
      <div className="grid w-6 place-items-center">
        <span className="col-start-1 row-start-1 text-muted-foreground tabular-nums text-lg transition group-hover/item:opacity-0 group-has-focus-visible/item:opacity-0">
          {position}
        </span>
        <span className="col-start-1 row-start-1 opacity-0 transition group-hover/item:opacity-100 group-has-focus-visible/item:opacity-100">
          <IconButton variant="ghost" size="icon-xs" tooltip={`Play ${title}`}>
            <IconPlayerPlayFilled />
          </IconButton>
        </span>
      </div>
      <Item.Media variant="image">
        <Image src={cover} alt="" width={80} height={80} />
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
