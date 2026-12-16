import { Row } from '@/components/shared/Row';
import { cn } from 'cn';

import { CheckMark } from './CheckMark.shared';

type Props = { label: string; doneLabel: string; className?: string };

export function PayButton({ label, doneLabel, className }: Props) {
  return (
    <span
      data-part="pay"
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-foreground font-semibold text-background',
        className,
      )}
    >
      <span data-part="pay-label" className="opacity-0">
        {label}
      </span>
      <svg
        data-part="pay-spinner"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        className="absolute size-3 opacity-0"
      >
        <circle cx={12} cy={12} r={9} className="opacity-30" />
        <path d="M12 3a9 9 0 0 1 9 9" />
      </svg>
      <span
        data-part="pay-success"
        className="absolute inset-0 flex items-center justify-center bg-reward-success text-white"
      >
        <Row gap="xs" className="items-center">
          <CheckMark part="pay-check" className="size-3" />
          {doneLabel}
        </Row>
      </span>
    </span>
  );
}
