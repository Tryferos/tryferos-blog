import Image from 'next/image';

import { Item } from '@/components/ui/Item';

type Props = {
  title: string;
  artist: string;
  duration: string;
  cover: string;
  variant: 'outline' | 'muted' | 'plain';
  size: 'default' | 'unpadded';
};

export function SongItem({
  title,
  artist,
  duration,
  cover,
  variant,
  size,
}: Props) {
  return (
    <Item render={<li />} variant={variant} size={size}>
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
