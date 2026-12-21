import { Fragment } from 'react';

import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { listSeparations } from '@/data/list.separations';
import type { ListSeparation } from '@/types/vocabulary.types';

import { songs } from '../../data/songs';
import { SongItem } from './SongItem';

const itemStyles = {
  border: { variant: 'outline', size: 'default' },
  spacing: { variant: 'plain', size: 'unpadded' },
  fill: { variant: 'muted', size: 'default' },
  divider: { variant: 'plain', size: 'unpadded' },
} as const;

type Props = { separation: ListSeparation };

export function SongList({ separation }: Props) {
  const isDivided = separation === listSeparations.divider;
  return (
    <Column render={<ul />} gap="sm">
      {songs.map((song, index) => (
        <Fragment key={song.title}>
          {isDivided && index > 0 && <Separator render={<li />} size="thick" />}
          <SongItem {...song} {...itemStyles[separation]} />
        </Fragment>
      ))}
    </Column>
  );
}
