import type { ListSeparation } from '@/types/vocabulary.types';

import { SongList } from './SongList';

type Props = { separation: ListSeparation };

export function SeparationExample({ separation }: Props) {
  return (
    <div className="rounded-xl border bg-background p-4 md:p-6">
      <SongList separation={separation} />
    </div>
  );
}
