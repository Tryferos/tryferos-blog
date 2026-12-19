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
    <li
      id={id}
      data-scroll-anchor=""
      className="group/term relative scroll-mt-8"
    >
      {aliases?.map(alias => (
        <span
          key={alias}
          id={alias}
          aria-hidden
          className="absolute inset-x-0 top-0 scroll-mt-8"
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
        className="pointer-events-none absolute -inset-3 rounded-2xl bg-plate-red/5 ring-2 ring-plate-red"
      />
    </LazyMotion>
  );
}
