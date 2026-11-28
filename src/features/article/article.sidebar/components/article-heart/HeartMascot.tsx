'use client';

import { motion } from 'motion/react';
import { useId } from 'react';

import { HeartEyes } from './HeartEyes';
import { heartGeometry } from '../../data/heart.geometry';
import { heartLiquidSpring, heartWaveLoop } from '@/data/motion.tokens';

type Props = { fill: number; taps: number; isHappy: boolean };

export function HeartMascot({ fill, taps, isHappy }: Props) {
  const id = useId().replaceAll(/[^\w-]/g, '');
  const heartClip = `${id}-heart`;
  const liquidMask = `${id}-liquid`;
  const face = { fill, taps, isHappy };
  const { width, height } = heartGeometry;
  const liquidY =
    heartGeometry.emptyLiquidY - fill * heartGeometry.liquidTravel;

  return (
    <svg
      viewBox={`0 0 ${String(width)} ${String(height)}`}
      aria-hidden
      className="size-full overflow-visible"
    >
      <defs>
        <clipPath id={heartClip}>
          <path d={heartGeometry.path} />
        </clipPath>
        <mask
          id={liquidMask}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={width}
          height={height}
        >
          <motion.g
            initial={{ y: heartGeometry.emptyLiquidY }}
            animate={{ y: liquidY }}
            transition={heartLiquidSpring}
          >
            <motion.path
              d={heartGeometry.wavePath}
              fill="white"
              animate={{ x: [0, -heartGeometry.waveLength] }}
              transition={heartWaveLoop}
            />
          </motion.g>
        </mask>
      </defs>
      <g clipPath={`url(#${heartClip})`}>
        <rect width={width} height={height} className="fill-heart/15" />
        <HeartEyes {...face} className="fill-heart stroke-heart" />
        <g mask={`url(#${liquidMask})`}>
          <rect width={width} height={height} className="fill-heart" />
          <HeartEyes {...face} className="fill-white stroke-white" />
          <path
            d={heartGeometry.shinePath}
            fill="none"
            strokeWidth={heartGeometry.strokeWidth}
            strokeLinecap="round"
            className="stroke-white opacity-60"
          />
        </g>
      </g>
      <path
        d={heartGeometry.path}
        fill="none"
        strokeWidth={heartGeometry.outlineWidth}
        strokeLinejoin="round"
        className="stroke-heart"
      />
    </svg>
  );
}
