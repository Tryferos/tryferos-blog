import { useId } from 'react';

import { planePanels, sheet } from '@/data/letter-helper.geometry';
import { SheetSeal } from './SheetSeal.shared';

const halves = [
  {
    name: 'right',
    className: 'letter-plane-half',
    fromSheet: `translate(${String(-sheet.center)} 0)`,
  },
  {
    name: 'left',
    className: 'letter-plane-half letter-plane-mirrored',
    fromSheet: `translate(${String(sheet.center)} 0) scale(-1 1)`,
  },
];

export function PaperPlane() {
  return (
    <div data-part="plane" className="letter-plane">
      {halves.map(({ name, className, fromSheet }) => (
        <div key={name} className={className}>
          <div data-part="keel" className="letter-plane-keel">
            <Panel {...planePanels.keel} fromSheet={fromSheet} />
            <div data-part="wing" className="letter-plane-wing">
              <Panel {...planePanels.wing} fromSheet={fromSheet} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

type PanelProps = {
  viewBox: string;
  outline: string;
  flap: string;
  fromSheet: string;
};

function Panel({ viewBox, outline, flap, fromSheet }: PanelProps) {
  const clipId = useId();

  return (
    <svg
      viewBox={viewBox}
      strokeWidth={3}
      strokeLinejoin="round"
      className="letter-plane-panel stroke-(--envelope-edge)"
    >
      <clipPath id={clipId}>
        <path d={outline} />
      </clipPath>
      <path d={outline} className="fill-(--envelope-outside)" />
      <g clipPath={`url(#${clipId})`}>
        <g transform={fromSheet}>
          <g data-part="tucked-seal">
            <SheetSeal />
          </g>
        </g>
      </g>
      <path d={flap} className="fill-(--envelope-reverse)" />
    </svg>
  );
}
