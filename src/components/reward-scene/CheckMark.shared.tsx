import { cn } from 'cn';

type Props = { part: string; className?: string };

export function CheckMark({ part, className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0', className)}
    >
      <path data-part={part} d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}
