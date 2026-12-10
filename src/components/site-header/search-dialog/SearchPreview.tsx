import { useCommandState } from 'cmdk';

import { ScrollArea } from '@/components/ui/ScrollArea';
import { Separator } from '@/components/ui/Separator';
import type {
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
} from '@/types/search.types';

type Props<Link extends SearchLink> = Pick<
  SearchRenderers<Link>,
  'renderPreview'
> & {
  groups: SearchGroupOf<Link>[];
  onNavigate: () => void;
};

export function SearchPreview<Link extends SearchLink>({
  groups,
  renderPreview,
  onNavigate,
}: Props<Link>) {
  const activeHref = useCommandState(state => state.value);
  const hasResults = useCommandState(state => state.filtered.count > 0);
  const group = groups.find(candidate =>
    candidate.links.some(link => link.href === activeHref),
  );
  const link = group?.links.find(candidate => candidate.href === activeHref);
  if (!hasResults || !group || !link) return null;

  return (
    <>
      <Separator orientation="vertical" className="max-md:hidden" />
      <div className="flex min-w-0 flex-1 bg-muted/50 max-md:hidden">
        <ScrollArea className="min-h-0 flex-1">
          <div className="p-5">
            {renderPreview({ group, link, onNavigate })}
          </div>
        </ScrollArea>
      </div>
    </>
  );
}
