import type { ComponentProps } from 'react';

import { Spacer } from '@/components/shared/Spacer';

type Props = ComponentProps<'h2'>;

export function SectionHeading({ children, ...props }: Props) {
  return (
    <>
      <Spacer size="2xl" />
      <h2
        className="scroll-mt-24 text-2xl font-semibold text-foreground"
        {...props}
      >
        {children}
      </h2>
      <Spacer size="xs" />
    </>
  );
}
