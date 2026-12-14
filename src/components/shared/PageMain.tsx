import type { ComponentProps } from 'react';

import { Spacer } from '@/components/shared/Spacer';
import type { spacings } from '@/data/layout.tokens';
import { cn } from 'cn';

type Props = ComponentProps<'main'> & { topSpace?: keyof typeof spacings };

export function PageMain({
  className,
  topSpace = 'xl',
  children,
  ...props
}: Props) {
  return (
    <main
      className={cn('mx-auto w-full max-w-page flex-1 px-6', className)}
      {...props}
    >
      <Spacer size={topSpace} />
      {children}
      <Spacer size="2xl" />
    </main>
  );
}
