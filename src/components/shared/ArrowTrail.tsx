import type { CSSProperties } from 'react';

import { arrowTrailSlidePixels } from '@/data/motion.tokens';
import { cn } from 'cn';

const chevronClassName =
  '-translate-x-(--arrow-trail-slide) opacity-0 transition-all duration-0 ease-out group-hover/item:translate-x-0 group-hover/item:duration-200 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100 group-focus-visible/item:duration-200';

const trailStyle: CSSProperties & Record<`--arrow-trail-${string}`, string> = {
  '--arrow-trail-slide': `${String(arrowTrailSlidePixels)}px`,
};

type Props = { className?: string };

export function ArrowTrail({ className }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={trailStyle}
      className={cn(
        'h-6 w-10 shrink-0 text-muted-foreground transition-colors group-hover/item:text-primary',
        className,
      )}
    >
      <path d="M3 12h14M11 6l6 6l-6 6" />
      <path d="M21 6l6 6l-6 6" className={chevronClassName} />
      <path
        d="M31 6l6 6l-6 6"
        className={cn(chevronClassName, 'group-hover/item:delay-100')}
      />
    </svg>
  );
}
