import { cn } from 'cn';
import type { BlueprintSheet } from '@/types/blueprint-sheet.types';

import { BlueprintDrawing } from './BlueprintDrawing.shared';

type Props = { sheet: BlueprintSheet; className?: string };

export function HeaderBlueprint({ sheet, className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute -top-12 right-0 bottom-0 -z-10 flex w-2/3 items-center overflow-hidden text-muted-foreground/70 select-none mask-x-from-70% mask-x-to-100% mask-y-from-65% mask-y-to-100% mask-intersect max-lg:hidden lg:max-xl:w-3/5',
        className,
      )}
    >
      <BlueprintDrawing sheet={sheet} />
    </div>
  );
}
