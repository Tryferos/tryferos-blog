import { Column } from '@/components/shared/Column';
import type { ListSeparation } from '@/types/vocabulary.types';

import { SongList } from './SongList';

type Props = { separation: ListSeparation; description: string };

export function SeparationExample({ separation, description }: Props) {
  return (
    <Column gap="md">
      <div inert className="rounded-xl border bg-background p-4 md:p-6">
        <SongList separation={separation} />
      </div>
      <p className="max-w-lg text-sm leading-relaxed text-prose">
        {description}
      </p>
    </Column>
  );
}
