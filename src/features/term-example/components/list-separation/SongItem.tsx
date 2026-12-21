import { IconPlayerPlayFilled } from '@tabler/icons-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';

import { IconButton } from '@/components/shared/IconButton';
import { Item } from '@/components/ui/Item';

import { SongWaveform } from './SongWaveform';

type Props = {
  title: string;
  artist: string;
  duration: string;
  cover: string;
  accent: string;
  waveform: string;
  hasWaveform: boolean;
  variant: 'outline' | 'muted' | 'ghost' | 'accent';
};

export function SongItem({
  title,
  artist,
  duration,
  cover,
  accent,
  waveform,
  hasWaveform,
  variant,
}: Props) {
  const accentStyle: CSSProperties & Record<'--item-accent', string> = {
    '--item-accent': accent,
  };
  return (
    <Item render={<li />} variant={variant} style={accentStyle}>
      <Item.Media variant="image">
        <Image src={cover} alt="" width={80} height={80} />
      </Item.Media>
      <Item.Content>
        <Item.Title>{title}</Item.Title>
        <Item.Description>{artist}</Item.Description>
      </Item.Content>
      <Item.Actions>
        {hasWaveform && <SongWaveform levels={waveform} />}
        <div className="grid place-items-center">
          <span className="col-start-1 row-start-1 text-muted-foreground tabular-nums transition duration-300 ease-out-quint group-hover/item:scale-90 group-hover/item:opacity-0 group-hover/item:blur-2xs group-has-focus-visible/item:scale-90 group-has-focus-visible/item:opacity-0 group-has-focus-visible/item:blur-2xs motion-reduce:transition-none">
            {duration}
          </span>
          <span className="col-start-1 row-start-1 scale-90 opacity-0 blur-xs transition duration-300 ease-out-quint group-hover/item:scale-100 group-hover/item:opacity-100 group-hover/item:blur-none group-has-focus-visible/item:scale-100 group-has-focus-visible/item:opacity-100 group-has-focus-visible/item:blur-none motion-reduce:transition-none">
            <IconButton
              variant="ghost"
              size="icon-xs"
              tooltip={`Play ${title}`}
            >
              <IconPlayerPlayFilled />
            </IconButton>
          </span>
        </div>
      </Item.Actions>
    </Item>
  );
}
