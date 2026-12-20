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
  activeEntry?: { group: SearchGroupOf<Link>; link: Link };
  onNavigate: () => void;
};

export function SearchPreview<Link extends SearchLink>({
  activeEntry,
  renderPreview,
  onNavigate,
}: Props<Link>) {
  if (!activeEntry) return null;

  return (
    <>
      <Separator orientation="vertical" className="max-md:hidden" />
      <div className="flex min-w-0 flex-1 bg-muted/50 max-md:hidden">
        <ScrollArea className="min-h-0 flex-1">
          <div className="p-5">
            {renderPreview({
              group: activeEntry.group,
              link: activeEntry.link,
              onNavigate,
            })}
          </div>
        </ScrollArea>
      </div>
    </>
  );
}
