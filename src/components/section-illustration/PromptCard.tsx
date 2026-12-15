'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

type Props = { hatch: string };

export function PromptCard({ hatch }: Props) {
  return (
    <m.g variants={variants.riseIn}>
      <rect
        x="44"
        y="62"
        width="130"
        height="116"
        rx="6"
        fill="var(--plate-sheet)"
      />
      <path
        d="M66 76 L69 85 L78 88 L69 91 L66 100 L63 91 L54 88 L63 85 Z"
        fill="var(--plate-red)"
      />
      <rect
        x="58"
        y="112"
        width="100"
        height="6"
        rx="3"
        fill="var(--plate-ink)"
      />
      <rect
        x="58"
        y="124"
        width="80"
        height="6"
        rx="3"
        fill={`url(#${hatch})`}
      />
      <rect
        x="58"
        y="136"
        width="92"
        height="6"
        rx="3"
        fill={`url(#${hatch})`}
      />
      <rect
        x="58"
        y="152"
        width="56"
        height="12"
        rx="6"
        fill="var(--plate-ink)"
      />
      <rect x="120" y="152" width="2" height="12" fill="var(--plate-red)" />
    </m.g>
  );
}
