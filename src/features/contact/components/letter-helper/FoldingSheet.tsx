import { useId } from 'react';

import {
  carriedCorner,
  cornerFlap,
  sheet,
  sheetOutlines,
  sideFlap,
} from '@/data/letter-helper.geometry';
import { FlapArt } from '../envelope-art/FlapArt.shared';
import { PocketArt } from '../envelope-art/PocketArt.shared';
import { SheetSeal } from './SheetSeal.shared';

const sides = [
  { name: 'right', transform: `translate(${String(sheet.center)} 0)` },
  {
    name: 'left',
    transform: `translate(${String(sheet.center)} 0) scale(-1 1)`,
  },
];

export function FoldingSheet() {
  const clipId = useId();

  return (
    <svg
      data-part="sheet"
      viewBox={`0 0 ${String(sheet.width)} ${String(sheet.height)}`}
      strokeWidth={3}
      strokeLinejoin="round"
      className="letter-folding stroke-(--envelope-edge)"
    >
      <clipPath id={clipId}>
        <path data-part="outline" d={sheetOutlines.flat} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g transform={`translate(${String(sheet.width)} 0) rotate(90)`}>
          <PocketArt />
          <FlapArt className="fill-(--envelope-fold)" />
        </g>
        <SheetSeal />
      </g>
      <path data-part="outline" d={sheetOutlines.flat} fill="none" />
      {sides.map(({ name, transform }) => (
        <g key={name} transform={transform}>
          <Flap part="corner" shape={cornerFlap.open} />
          <Flap part="side" shape={sideFlap.open} />
          <path
            data-part="carried"
            d={carriedCorner.open}
            className="fill-(--envelope-reverse) opacity-0"
          />
        </g>
      ))}
    </svg>
  );
}

type FlapProps = { part: string; shape: string };

function Flap({ part, shape }: FlapProps) {
  return (
    <g data-part={part} className="opacity-0">
      <path
        data-part={`${part}-fold`}
        d={shape}
        className="fill-(--envelope-reverse)"
      />
      <g data-part={`${part}-outside`}>
        <path
          data-part={`${part}-fold`}
          d={shape}
          className="fill-(--envelope-outside)"
        />
      </g>
    </g>
  );
}
