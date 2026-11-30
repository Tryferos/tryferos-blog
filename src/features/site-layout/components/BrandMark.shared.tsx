import { cn } from '@/lib/utils';

type Props = { className?: string };

export function BrandMark({ className }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={cn('size-8.5 shrink-0', className)}
    >
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M14.5 7.5v12q0 4.5 4.5 4.5h2.5M10 12.5h11"
        fill="none"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-foreground"
      />
    </svg>
  );
}
