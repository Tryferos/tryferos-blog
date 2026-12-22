import { cn } from 'cn';

import { FlapArt } from '../envelope-art/FlapArt.shared';

type Props = { part: string; className: string; fillClassName: string };

export function EnvelopeFlap({ part, className, fillClassName }: Props) {
  return (
    <div aria-hidden data-part={part} className={cn('letter-flap', className)}>
      <svg
        viewBox="0 0 600 220"
        strokeWidth={1.5}
        strokeLinejoin="round"
        className="size-full overflow-visible stroke-(--envelope-edge)"
      >
        <FlapArt className={fillClassName} />
      </svg>
    </div>
  );
}
