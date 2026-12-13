import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import { mascotPoses } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

type Props = { origin: string; children: ReactNode };

export function MascotEmote({ origin, children }: Props) {
  return (
    <m.g
      initial={{ opacity: 0, scale: mascotPoses.emotePopScale }}
      animate={{ opacity: [...mascotMotion.emoteOpacity], scale: 1 }}
      transition={{
        scale: mascotMotion.emotePop,
        opacity: mascotMotion.emoteFade,
      }}
      className={origin}
    >
      {children}
    </m.g>
  );
}
