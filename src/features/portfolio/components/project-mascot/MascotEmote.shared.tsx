import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import { mascotEmote } from '../../data/project-mascot.motion';

type Props = { position?: number; children: ReactNode };

export function MascotEmote({ position = 0, children }: Props) {
  return (
    <m.g
      initial={mascotEmote.hidden}
      animate={mascotEmote.shown}
      exit={mascotEmote.exit}
      transition={{
        ...mascotEmote.transition,
        delay: mascotEmote.delay + position * mascotEmote.stagger,
      }}
    >
      {children}
    </m.g>
  );
}
