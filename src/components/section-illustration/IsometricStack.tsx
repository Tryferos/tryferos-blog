'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

const edge = {
  stroke: 'var(--plate-ink)',
  strokeWidth: 1.5,
  strokeLinejoin: 'round',
} as const;

const guide = {
  stroke: 'var(--plate-sheet)',
  strokeWidth: 1,
  strokeDasharray: '3 3',
} as const;

type Props = { hatch: string };

export function IsometricStack({ hatch }: Props) {
  return (
    <m.g variants={variants.riseIn}>
      <polygon
        points="206.6,138 262,170 262,176 206.6,144"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="317.4,138 262,170 262,176 317.4,144"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="262,106 317.4,138 262,170 206.6,138"
        fill={`url(#${hatch})`}
        {...edge}
      />
      <g {...guide}>
        <line x1="317.4" y1="138" x2="317.4" y2="114" />
        <line x1="206.6" y1="138" x2="206.6" y2="114" />
        <line x1="262" y1="170" x2="262" y2="146" />
      </g>
      <polygon
        points="206.6,108 262,140 262,146 206.6,114"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="317.4,108 262,140 262,146 317.4,114"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="262,76 317.4,108 262,140 206.6,108"
        fill="var(--plate-sheet)"
        {...edge}
      />
      <g stroke="var(--plate-ink)" strokeWidth="3" strokeLinecap="round">
        <line x1="236" y1="101" x2="268" y2="119.5" />
        <line x1="248" y1="96" x2="272" y2="110" />
        <line x1="258" y1="88" x2="292" y2="107.5" />
      </g>
      <g {...guide}>
        <line x1="317.4" y1="108" x2="317.4" y2="84" />
        <line x1="206.6" y1="108" x2="206.6" y2="84" />
        <line x1="262" y1="140" x2="262" y2="116" />
      </g>
      <polygon
        points="206.6,78 262,110 262,116 206.6,84"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="317.4,78 262,110 262,116 317.4,84"
        fill="var(--plate-paper)"
        {...edge}
      />
      <polygon
        points="262,46 317.4,78 262,110 206.6,78"
        fill="var(--plate-sheet)"
        {...edge}
      />
      <polygon
        points="262,60 293.2,78 262,96 230.8,78"
        fill="var(--plate-red)"
      />
    </m.g>
  );
}
