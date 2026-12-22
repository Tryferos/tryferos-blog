import * as m from 'motion/react-m';

import { mascotMoods, mascotOrder } from '@/data/project-mascot.config';
import { eyePlacements, mascotCenterX } from '@/data/project-mascot.geometry';
import { eyePairs, gazePoses } from '@/data/project-mascot.poses';
import { poseTarget } from '@/lib/project-mascot-motion';
import { eyePath } from '@/lib/project-mascot-shapes';
import { mascotBlink, mascotMorph } from '@/data/project-mascot.motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type {
  MascotMood,
  Point,
  ProjectMascot as ProjectMascotKind,
} from '@/types/project-mascot.types';

const blinkingMoods = new Set<MascotMood>([
  mascotMoods.idle,
  mascotMoods.fidgeting,
  mascotMoods.interested,
]);
const sides = [
  { name: 'left', direction: -1 },
  { name: 'right', direction: 1 },
] as const;

const watchfulMoods = new Set<MascotMood>([
  mascotMoods.idle,
  mascotMoods.interested,
]);

type Props = { kind: ProjectMascotKind; mood: MascotMood; lookAt?: Point };

export function MascotEyes({ kind, mood, lookAt }: Props) {
  const isStill = useReducedMotion();
  const isBlinking = !isStill && blinkingMoods.has(mood);
  const isWatching = lookAt !== undefined && watchfulMoods.has(mood);
  const gaze = isWatching
    ? { x: { rest: lookAt.x }, y: { rest: lookAt.y } }
    : gazePoses[mood];
  const placement = eyePlacements[kind];
  const pair = eyePairs[kind][mood];
  const blinkTransition = {
    ...mascotBlink.transition,
    delay:
      mascotBlink.delay.base + mascotOrder[kind] * mascotBlink.delay.stagger,
  };

  return (
    <m.g
      initial={false}
      animate={poseTarget(gaze, isStill)}
      fill="none"
      strokeLinecap="round"
      className="stroke-mascot-ink"
    >
      {sides.map(({ name, direction }) => {
        const center = {
          x: mascotCenterX + direction * placement.gap,
          y: placement.y,
        };
        const shape = pair[name];
        const eye = { d: eyePath(center, shape), strokeWidth: shape.stroke };
        return (
          <m.g
            key={name}
            animate={isBlinking ? mascotBlink.keyframes : { scaleY: 1 }}
            transition={isBlinking ? blinkTransition : mascotMorph}
          >
            <m.path initial={eye} animate={eye} transition={mascotMorph} />
          </m.g>
        );
      })}
    </m.g>
  );
}
