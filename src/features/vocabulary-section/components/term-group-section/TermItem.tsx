import type { ReactNode } from 'react';

type Props = { id: string; aliases?: string[]; children: ReactNode };

export function TermItem({ id, aliases, children }: Props) {
  return (
    <li data-scroll-anchor="" className="group/term relative">
      {[id, ...(aliases ?? [])].map(anchorId => (
        <span
          key={anchorId}
          id={anchorId}
          aria-hidden
          className="absolute inset-x-0 top-1/2 scroll-mt-viewport-middle"
        />
      ))}
      {children}
    </li>
  );
}
