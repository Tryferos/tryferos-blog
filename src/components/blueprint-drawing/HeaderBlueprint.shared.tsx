import type { BlueprintSheet } from '@/types/blueprint-sheet.types';
import { cn } from 'cn';

import { BlueprintDrawing } from './BlueprintDrawing.shared';

type Props = { sheet: BlueprintSheet; className?: string };

export function HeaderBlueprint({ sheet, className }: Props) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -top-12 right-0 bottom-0 -z-10 flex w-2/3 items-center justify-center overflow-hidden text-muted-foreground/60 select-none mask-radial-from-40% mask-radial-to-100% mask-radial-closest-side max-lg:hidden"
    >
      <div className={cn('shrink-0', className)}>
        <BlueprintDrawing sheet={sheet} />
      </div>
    </div>
  );
}
