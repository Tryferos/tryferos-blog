import * as m from 'motion/react-m';

import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

export function CodebaseCheck() {
  return (
    <MascotEmote origin="origin-bottom-left transform-fill">
      <circle {...mascotGeometry.checkBadge} className="fill-added" />
      <m.path
        d={mascotGeometry.check}
        fill="none"
        strokeWidth={1.6}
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
