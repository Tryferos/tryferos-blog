import * as m from 'motion/react-m';

import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

export function TravelPlane() {
  return (
    <MascotEmote origin="origin-bottom-left transform-fill">
      <m.path
        d={mascotGeometry.planeTrail}
        fill="none"
        strokeWidth={1.2}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={mascotMotion.flight}
        className="stroke-muted-foreground"
      />
      <m.path
        d={mascotGeometry.plane}
        initial={mascotMotion.planeStart}
        animate={{ x: 0, y: 0 }}
        transition={mascotMotion.flight}
        className="fill-foreground"
      />
    </MascotEmote>
  );
}
