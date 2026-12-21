import * as m from 'motion/react-m';
import { useId } from 'react';

import { projectMascots } from '../../data/project-mascot.config';
import {
  mascotShadeOffset,
  mascotShines,
  mascotShineWidth,
  pinFace,
} from '../../data/project-mascot.geometry';
import { outlinePoses } from '../../data/project-mascot.poses';
import { poseTarget } from '../../lib/project-mascot-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type {
  MascotMood,
  ProjectMascot as ProjectMascotKind,
} from '../../types/project-mascot.types';

type Props = { kind: ProjectMascotKind; mood: MascotMood };

export function MascotBody({ kind, mood }: Props) {
  const id = useId().replaceAll(/[^\w-]/g, '');
  const isStill = useReducedMotion();
  const outlineId = `${id}-outline`;
  const outlineHref = `#${outlineId}`;
  const clipId = `${id}-clip`;
  const pose = outlinePoses[kind][mood];
  const isPin = kind === projectMascots.travel;

  return (
    <>
      <defs>
        <m.path
          id={outlineId}
          initial={{ d: pose.rest }}
          animate={poseTarget({ d: pose }, isStill)}
        />
        <clipPath id={clipId}>
          <use href={outlineHref} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <use href={outlineHref} fill="currentColor" />
        <use href={outlineHref} className="fill-mascot-ink/16" />
        <use href={outlineHref} {...mascotShadeOffset} fill="currentColor" />
        {isPin && <circle {...pinFace} className="fill-white/35" />}
        <path
          d={mascotShines[kind]}
          fill="none"
          strokeWidth={mascotShineWidth}
          strokeLinecap="round"
          className="stroke-white/50"
        />
      </g>
    </>
  );
}
