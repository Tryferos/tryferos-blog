import type { BlueprintSheet } from '@/types/blueprint-sheet.types';
import { cn } from 'cn';

import { BlueprintDrawing } from './BlueprintDrawing.shared';

type Props = { sheet: BlueprintSheet; className?: string };

export function HeaderBlueprint({ sheet, className }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute top-0 right-0 -z-10 text-muted-foreground/60 select-none mask-radial-from-45% mask-radial-to-100% mask-radial-closest-side max-lg:hidden',
        className,
      )}
    >
      <BlueprintDrawing sheet={sheet} />
    </div>
  );
}
