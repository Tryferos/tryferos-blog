import { cn } from 'cn';

const chevronClassName =
  'opacity-0 blur-xs transition-all duration-200 ease-out group-hover/item:opacity-100 group-hover/item:blur-none group-focus-visible/item:opacity-100 group-focus-visible/item:blur-none';

type Props = { className?: string };

export function ArrowTrail({ className }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 34 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-6 w-8.5', className)}
    >
      <path d="M3 12h14M11 6l6 6l-6 6" />
      <path d="M21 7l5 5l-5 5" className={chevronClassName} />
      <path
        d="M27 7l5 5l-5 5"
        className={cn(chevronClassName, 'group-hover/item:delay-100')}
      />
    </svg>
  );
}
