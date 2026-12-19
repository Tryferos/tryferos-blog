'use client';

import { LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import { termHighlightFlash } from '@/data/motion.tokens';
import { isQuietReturn } from '@/lib/quiet-term-return';

import { useNavigationEntry } from '../../hooks/useNavigationEntry';

type Props = { id: string; aliases?: string[]; children: ReactNode };

export function TermItem({ id, aliases, children }: Props) {
  const entry = useNavigationEntry();
  const targetHash = new URL(entry?.url ?? 'about:blank').hash;
  const targetId = targetHash.slice(1);
  const isTarget = targetId === id || (aliases?.includes(targetId) ?? false);
  const isHighlighted = isTarget && entry !== null && !isQuietReturn(entry);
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
      {isHighlighted && <TermHighlight key={entry.key} />}
    </li>
  );
}

function TermHighlight() {
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={termHighlightFlash.animate}
        transition={termHighlightFlash.transition}
        className="pointer-events-none absolute -inset-3 rounded-2xl ring-1 ring-plate-red/60"
      />
    </LazyMotion>
  );
}
