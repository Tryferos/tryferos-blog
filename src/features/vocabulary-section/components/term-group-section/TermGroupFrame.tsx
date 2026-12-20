import type { ReactNode } from 'react';

import { Reveal } from '@/components/shared/Reveal';

type Props = {
  id: string;
  titleId: string;
  position: number;
  isDeferred: boolean;
  children: ReactNode;
};

export function TermGroupFrame({
  id,
  titleId,
  position,
  isDeferred,
  children,
}: Props) {
  const className = '-m-4 scroll-mt-20 p-4 render-when-near';
  if (isDeferred) {
    return (
      <section
        id={id}
        aria-labelledby={titleId}
        data-deferred-plates=""
        className={className}
      >
        {children}
      </section>
    );
  }
  return (
    <Reveal
      part="section"
      position={position}
      render={<section />}
      id={id}
      aria-labelledby={titleId}
      className={className}
    >
      {children}
    </Reveal>
  );
}
