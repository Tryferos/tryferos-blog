import * as m from 'motion/react-m';

import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

export function LinterSquiggle() {
  return (
    <MascotEmote origin="origin-center transform-fill">
      <g fill="none" strokeWidth={1.8} strokeLinecap="round">
        <m.path
          initial={{ d: mascotGeometry.squiggleWavy }}
          animate={{ d: mascotGeometry.squiggleStraight }}
          transition={mascotMotion.squiggleFix}
          className="stroke-removed"
        />
        <m.path
          d={mascotGeometry.squiggleStraight}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={mascotMotion.squiggleFix}
          className="stroke-added"
        />
      </g>
    </MascotEmote>
  );
}
