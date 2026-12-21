import { Fragment } from 'react';

import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { listSeparations } from '@/data/list.separations';
import type { ListSeparation, SongProgress } from '@/types/vocabulary.types';

import { songs } from '../../data/songs';
import { SongItem } from './SongItem';

const itemVariants = {
  border: 'outline',
  spacing: 'ghost',
  fill: 'muted',
  divider: 'ghost',
  accent: 'accent',
} as const;

type Props = {
  separation: ListSeparation;
  playingSrc: string | null;
  progress: SongProgress;
  onToggle: (src: string) => void;
};

export function SongList({
  separation,
  playingSrc,
  progress,
  onToggle,
}: Props) {
  const isDivided = separation === listSeparations.divider;
  const isSpaced = separation === listSeparations.spacing;
  return (
    <Column render={<ul />} gap={isSpaced ? 'none' : 'xs'}>
      {songs.map((song, index) => (
        <Fragment key={song.title}>
          {isDivided && index > 0 && <Separator render={<li />} size="thick" />}
          <SongItem
            {...song}
            variant={itemVariants[separation]}
            isPlaying={playingSrc === song.audio}
            progress={progress[song.audio] ?? 0}
            onToggle={() => {
              onToggle(song.audio);
            }}
          />
        </Fragment>
      ))}
    </Column>
  );
}
