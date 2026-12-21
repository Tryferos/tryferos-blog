import * as m from 'motion/react-m';

import {
  cleanCheck,
  emoteStrokeWidth,
} from '../../data/project-mascot.geometry';
import { MascotEmote } from './MascotEmote.shared';
import { mascotCheckDraw } from '../../data/project-mascot.motion';

export function LinterCheck() {
  return (
    <MascotEmote>
      <circle
        {...cleanCheck.badge}
        strokeWidth={emoteStrokeWidth}
        className="fill-added stroke-background"
      />
      <m.path
        d={cleanCheck.path}
        fill="none"
        strokeWidth={emoteStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={mascotCheckDraw}
        className="stroke-background"
      />
    </MascotEmote>
  );
}
