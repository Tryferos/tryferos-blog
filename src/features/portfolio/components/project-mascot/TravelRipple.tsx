import * as m from 'motion/react-m';

import { pinShadow } from '../../data/project-mascot.geometry';
import { mascotEmote, mascotRipple } from '../../data/project-mascot.motion';

const rings = [0, 1];

export function TravelRipple() {
  return rings.map(ring => (
    <m.ellipse
      key={ring}
      {...pinShadow}
      fill="none"
      strokeWidth="1"
      initial={mascotRipple.hidden}
      animate={mascotRipple.spread}
      exit={mascotEmote.exit}
      transition={{
        ...mascotRipple.transition,
        delay: mascotRipple.delay + ring * mascotRipple.stagger,
      }}
      className="stroke-mascot-travel"
    />
  ));
}
