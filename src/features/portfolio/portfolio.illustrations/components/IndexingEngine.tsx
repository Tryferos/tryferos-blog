import { indexingEngineGeometry as geometry } from '../data/indexing-engine.geometry';
import { plateGeometry } from '../data/plate.geometry';
import { PlateSheet } from './plate-sheet/PlateSheet.shared';

const hatchId = 'indexing-engine-hatch';
const hatch = `url(#${hatchId})`;

export function IndexingEngine() {
  return (
    <PlateSheet
      viewBox={geometry.viewBox}
      hatchId={hatchId}
      callouts={geometry.callouts}
      caption={geometry.caption}
      figure="Fig. 1."
      title="INDEXING ENGINE"
    >
      <path d={geometry.paper} />
      <path d={geometry.paperCurl} strokeWidth="0.5" />
      <path
        d={geometry.paperBehindPlaten}
        strokeDasharray={plateGeometry.hiddenDash}
      />
      <path d={geometry.writtenLines} strokeWidth="0.5" />

      <path d={geometry.platen} />
      <path d={geometry.platenLeftEnd} />
      <path d={geometry.platenRightEnd} />
      <path d={geometry.platenShading} strokeWidth="0.45" />
      <path d={geometry.knobs} />
      <path d={geometry.knurls} strokeWidth="0.45" />
      <path
        d={geometry.platenAxis}
        strokeDasharray={plateGeometry.axisDash}
        strokeWidth="0.35"
      />

      <path d={geometry.carriageRail} fill={hatch} />
      <path d={geometry.typeGuide} />
      <path d={geometry.segment} fill={hatch} />
      <path d={geometry.typeBars} strokeWidth="0.7" />
      <path d={geometry.typeSlugs} strokeWidth="0.7" />
      <path
        d={geometry.strikePath}
        strokeDasharray={plateGeometry.hiddenDash}
      />

      <path d={geometry.sidePlates} fill={hatch} />
      <path
        d={geometry.keyLinkages}
        strokeDasharray={plateGeometry.hiddenDash}
        strokeWidth="0.5"
      />
      <path d={geometry.keys} />
      <path d={geometry.base} fill={hatch} />
      <path d={geometry.feet} />

      <path
        d={geometry.drawerTravel}
        strokeDasharray={plateGeometry.axisDash}
        strokeWidth="0.5"
      />
      <path
        d={geometry.drawerBody}
        strokeDasharray={plateGeometry.hiddenDash}
      />
      <path d={geometry.cardTabs} strokeWidth="0.6" />
      <path d={geometry.drawerFront} />
      <path d={geometry.labelHolder} strokeWidth="0.6" />
      <path d={geometry.drawerPull} />
      <path
        d={geometry.cardFloor}
        strokeDasharray={plateGeometry.hiddenDash}
        strokeWidth="0.5"
      />
    </PlateSheet>
  );
}
