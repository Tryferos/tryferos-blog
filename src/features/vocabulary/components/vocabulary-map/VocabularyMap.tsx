'use client';

import { Toggle } from '@/components/ui/Toggle';
import { useTermFilter } from '../../hooks/useTermFilter';
import type { MapGroup } from '../../types/vocabulary.types';

import { InkSlab } from './InkSlab';
import { TermSquares } from './TermSquares';

type Props = { groups: MapGroup[] };

export function VocabularyMap({ groups }: Props) {
  const { groupSlug, toggleGroup, visibleIds } = useTermFilter();

  return (
    <div className="relative isolate min-w-0 px-6 pt-6 pb-5 text-plate-paper">
      <InkSlab />
      <p className="mb-3 text-sm opacity-75">
        One square per term. Pick a group to filter.
      </p>
      <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {groups.map(group => (
          <li key={group.slug}>
            <Toggle
              variant="slab"
              size="row"
              pressed={groupSlug === group.slug}
              onPressedChange={() => {
                toggleGroup(group.slug);
              }}
            >
              <span className="flex w-full min-w-0 items-center gap-2.5">
                <span className="w-24 shrink-0">{group.shortTitle}</span>
                <TermSquares termIds={group.termIds} visibleIds={visibleIds} />
              </span>
            </Toggle>
          </li>
        ))}
      </ul>
    </div>
  );
}
