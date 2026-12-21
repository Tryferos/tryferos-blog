import { Fragment } from 'react';

import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { listSeparations } from '@/data/list.separations';
import type { ListSeparation } from '@/types/vocabulary.types';

import { songs } from '../../data/songs';
import { SongItem } from './SongItem';

const itemVariants = {
  border: 'outline',
  spacing: 'plain',
  fill: 'muted',
  divider: 'plain',
} as const;

type Props = { separation: ListSeparation };

export function SongList({ separation }: Props) {
  const isDivided = separation === listSeparations.divider;
  const isSpaced = separation === listSeparations.spacing;
  return (
    <Column render={<ul />} gap={isSpaced ? 'none' : 'xs'}>
      {songs.map((song, index) => (
        <Fragment key={song.title}>
          {isDivided && index > 0 && <Separator render={<li />} size="thick" />}
          <SongItem
            {...song}
            position={index + 1}
            variant={itemVariants[separation]}
          />
        </Fragment>
      ))}
    </Column>
  );
}
