import { cva } from 'class-variance-authority';

import { spacings } from '@/data/layout.tokens';

type Props = { size: keyof typeof spacings };

export function Spacer({ size }: Props) {
  return <div aria-hidden className={spacerVariants({ size })} />;
}

const spacerVariants = cva('w-full shrink-0', { variants: { size: spacings } });
