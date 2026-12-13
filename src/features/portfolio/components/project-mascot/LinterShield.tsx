import * as m from 'motion/react-m';

import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

export function LinterShield() {
  return (
    <MascotEmote origin="origin-bottom-left transform-fill">
      <path
        d={mascotGeometry.shield}
        strokeWidth={mascotGeometry.shieldRingWidth}
        strokeLinejoin="round"
        className="fill-added stroke-background"
      />
      <m.path
        d={mascotGeometry.shieldCheck}
        fill="none"
        strokeWidth={mascotGeometry.shieldCheckWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={mascotMotion.drawIn}
        className="stroke-background"
      />
    </MascotEmote>
  );
}
