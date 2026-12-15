import { lexiconWheelGeometry as geometry } from '../data/lexicon-wheel.geometry';
import { plateGeometry } from '../data/plate.geometry';
import { PlateSheet } from './plate-sheet/PlateSheet.shared';

const hatchId = 'lexicon-wheel-hatch';
const hatch = `url(#${hatchId})`;

export function LexiconWheel() {
  return (
    <PlateSheet
      viewBox={geometry.viewBox}
      hatchId={hatchId}
      callouts={geometry.callouts}
      caption={geometry.caption}
      figure="Fig. 2."
      title="LEXICON WHEEL, EXPLODED"
    >
      <path
        d={geometry.axis}
        strokeDasharray={plateGeometry.axisDash}
        strokeWidth="0.35"
      />

      <path d={geometry.capTop} />
      <path d={geometry.capBore} />
      <path d={geometry.capBody} />
      <path d={geometry.capFacets} strokeWidth="0.5" />

      <path d={geometry.springFront} />
      <path
        d={geometry.springBack}
        strokeDasharray={plateGeometry.fineHiddenDash}
        strokeWidth="0.5"
      />

      <path d={geometry.wheelTop} />
      <path d={geometry.wheelInnerRim} strokeWidth="0.6" />
      <path d={geometry.wheelBand} />
      <path
        d={geometry.wheelBandBack}
        strokeDasharray={plateGeometry.hiddenDash}
        strokeWidth="0.5"
      />
      <path d={geometry.rimTicks} strokeWidth="0.5" />
      <path d={geometry.spokes} strokeWidth="0.5" />
      <g
        stroke="none"
        fill="currentColor"
        fontSize="7"
        textAnchor="middle"
        className="font-serif"
      >
        {geometry.rimLetters.map(({ letter, x, y }) => (
          <text key={x} x={x} y={y}>
            {letter}
          </text>
        ))}
      </g>
      <path d={geometry.hub} fill={hatch} />
      <path d={geometry.bore} />
      <path d={geometry.keyway} strokeWidth="0.5" />

      <path d={geometry.washerFace} fillRule="evenodd" fill={hatch} />
      <path d={geometry.washerEdge} />

      <path d={geometry.shaftTop} />
      <path d={geometry.shaftBody} />
      <path d={geometry.threads} strokeWidth="0.45" />
      <path d={geometry.shaftKeyway} strokeWidth="0.5" />
      <path d={geometry.key} strokeWidth="0.6" />
      <path
        d={geometry.keyTravel}
        strokeDasharray={plateGeometry.axisDash}
        strokeWidth="0.4"
      />

      <path d={geometry.flangeTop} />
      <path d={geometry.flangeBody} />
      <path d={geometry.flangeBore} fill={hatch} />
      <path
        d={geometry.flangeBoreHidden}
        strokeDasharray={plateGeometry.fineHiddenDash}
        strokeWidth="0.5"
      />
      <path d={geometry.boltHoles} strokeWidth="0.5" />
    </PlateSheet>
  );
}
