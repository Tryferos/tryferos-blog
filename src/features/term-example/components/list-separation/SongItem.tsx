import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
} from '@tabler/icons-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';

import { IconButton } from '@/components/shared/IconButton';
import { Item } from '@/components/ui/Item';
import { cn } from 'cn';

import { SongWaveform } from './SongWaveform';

type Props = {
  title: string;
  artist: string;
  duration: string;
  cover: string;
  accent: string;
  waveform: string;
  variant: 'outline' | 'muted' | 'ghost' | 'accent';
  isPlaying: boolean;
  onToggle: () => void;
};

export function SongItem({
  title,
  artist,
  duration,
  cover,
  accent,
  waveform,
  variant,
  isPlaying,
  onToggle,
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
        <Item.Description>
          {artist} · <span className="tabular-nums">{duration}</span>
        </Item.Description>
      </Item.Content>
      <Item.Actions>
        <div className="grid items-center justify-items-end">
          <span
            className={cn(
              'col-start-1 row-start-1 transition duration-300 ease-out-quint group-hover/item:scale-90 group-hover/item:opacity-0 group-hover/item:blur-2xs group-has-focus-visible/item:scale-90 group-has-focus-visible/item:opacity-0 group-has-focus-visible/item:blur-2xs motion-reduce:transition-none',
              isPlaying && 'scale-90 opacity-0 blur-2xs',
            )}
          >
            <SongWaveform levels={waveform} />
          </span>
          <span
            className={cn(
              'col-start-1 row-start-1 scale-90 opacity-0 blur-xs transition duration-300 ease-out-quint group-hover/item:scale-100 group-hover/item:opacity-100 group-hover/item:blur-none group-has-focus-visible/item:scale-100 group-has-focus-visible/item:opacity-100 group-has-focus-visible/item:blur-none motion-reduce:transition-none',
              isPlaying && 'scale-100 opacity-100 blur-none',
            )}
          >
            <IconButton
              variant="ghost"
              size="icon-xs"
              tooltip={isPlaying ? `Pause ${title}` : `Play ${title}`}
              aria-pressed={isPlaying}
              onClick={onToggle}
            >
              {isPlaying ? <IconPlayerPauseFilled /> : <IconPlayerPlayFilled />}
            </IconButton>
          </span>
        </div>
      </Item.Actions>
    </Item>
  );
}
