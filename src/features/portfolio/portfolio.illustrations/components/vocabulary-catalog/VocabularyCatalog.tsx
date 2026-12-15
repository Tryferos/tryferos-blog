import { CatalogCubes } from './CatalogCubes';
import { CatalogLiftedCard } from './CatalogLiftedCard';
import { IsoBox } from '../iso/IsoBox.shared';
import { IsoDotGrid } from '../iso/IsoDotGrid.shared';
import { IsoFace } from '../iso/IsoFace.shared';
import { IsoLine } from '../iso/IsoLine.shared';
import { IsoText } from '../iso/IsoText.shared';
import { isoArrow, isoPlanes } from '../../data/isometric.config';
import { vocabularyCatalog as catalog } from '../../data/vocabulary-catalog.geometry';
import { cardOutline, frontRectangle } from '../../lib/catalog-card';
import { arrowhead, isoPoint } from '../../lib/isometric';

const { width, depth, height, wall } = catalog.tray;

export function VocabularyCatalog() {
  return (
    <svg viewBox={catalog.viewBox} className="overflow-visible">
      <IsoDotGrid {...catalog.grid} />
      <IsoBox origin={isoPoint(0, 0, 0)} size={isoPoint(width, wall, height)} />
      <IsoBox origin={isoPoint(0, 0, 0)} size={isoPoint(wall, depth, height)} />
      {catalog.cards.map(card => (
        <IsoFace
          key={card.y}
          points={cardOutline(card.y, catalog.card.bottom, card.tab)}
        />
      ))}
      <IsoBox
        origin={isoPoint(width - wall, 0, 0)}
        size={isoPoint(wall, depth, height)}
      />
      <IsoBox
        origin={isoPoint(0, depth - wall, 0)}
        size={isoPoint(width, wall, height)}
      />
      <DrawerFront />
      <Flow />
      <CatalogCubes />
      <CatalogLiftedCard />
    </svg>
  );
}

function DrawerFront() {
  const { labelText } = catalog;
  return (
    <g>
      <IsoLine points={frontRectangle(depth, catalog.label)} />
      <IsoText
        plane={isoPlanes.front}
        at={isoPoint(labelText.x, depth, labelText.z)}
        size={labelText.fontSize}
      >
        A–Z
      </IsoText>
      <IsoLine points={frontRectangle(depth, catalog.handle)} />
    </g>
  );
}

function Flow() {
  const { y, from, to } = catalog.flow;
  const tip = isoPoint(to, y, 0);
  return (
    <g>
      <IsoLine points={[isoPoint(from, y, 0), tip]} isDashed />
      <IsoLine
        points={arrowhead(
          tip,
          isoPoint(isoArrow.length, 0, 0),
          isoPoint(0, isoArrow.spread, 0),
        )}
      />
    </g>
  );
}
