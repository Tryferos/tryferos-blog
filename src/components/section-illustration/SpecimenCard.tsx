'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

type Props = { hatch: string };

export function SpecimenCard({ hatch }: Props) {
  return (
    <m.g variants={variants.riseIn}>
      <rect
        x="44"
        y="50"
        width="130"
        height="148"
        rx="6"
        fill="var(--plate-sheet)"
      />
      <rect
        x="58"
        y="62"
        width="36"
        height="10"
        rx="5"
        fill="var(--plate-red)"
      />
      <text
        x="56"
        y="140"
        fontSize="78"
        fontWeight="600"
        fill="var(--plate-ink)"
        className="font-header"
      >
        Aa
      </text>
      <rect
        x="58"
        y="156"
        width="100"
        height="6"
        rx="3"
        fill="var(--plate-ink)"
      />
      <rect
        x="58"
        y="168"
        width="76"
        height="6"
        rx="3"
        fill={`url(#${hatch})`}
      />
      <rect
        x="58"
        y="180"
        width="88"
        height="6"
        rx="3"
        fill={`url(#${hatch})`}
      />
    </m.g>
  );
}
