import * as m from 'motion/react-m';

import { sleepLetters } from '../../data/project-mascot.geometry';
import { mascotEmote, mascotSnore } from '../../data/project-mascot.motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function MascotSnore() {
  const isStill = useReducedMotion();

  return (
    <m.g
      exit={mascotEmote.exit}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-muted-foreground"
    >
      {sleepLetters.map((letter, index) => (
        <m.path
          key={letter.path}
          d={letter.path}
          strokeWidth={letter.width}
          initial={mascotSnore.hidden}
          animate={isStill ? mascotEmote.shown : mascotSnore.drift}
          transition={{
            ...mascotSnore.transition,
            repeat: isStill ? 0 : Infinity,
            delay: mascotSnore.delay + index * mascotSnore.stagger,
          }}
        />
      ))}
    </m.g>
  );
}
