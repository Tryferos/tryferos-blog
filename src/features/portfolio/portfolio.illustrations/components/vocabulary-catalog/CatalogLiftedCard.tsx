import { IsoFace } from '../iso/IsoFace.shared';
import { IsoLine } from '../iso/IsoLine.shared';
import { IsoText } from '../iso/IsoText.shared';
import { isoArrow, isoPlanes } from '../../data/isometric.config';
import { vocabularyCatalog as catalog } from '../../data/vocabulary-catalog.geometry';
import { cardOutline } from '../../lib/catalog-card';
import { arrowhead, isoPoint, midway } from '../../lib/isometric';

export function CatalogLiftedCard() {
  const { y, bottom, slotTop, tab, text, lines } = catalog.lifted;
  const { left, right } = catalog.card;
  const arrowZ = midway(slotTop, bottom + isoArrow.length);
  return (
    <g>
      {[left, right].map(x => (
        <IsoLine
          key={x}
          points={[isoPoint(x, y, slotTop), isoPoint(x, y, bottom)]}
          isDashed
        />
      ))}
      <IsoLine
        points={arrowhead(
          isoPoint(right, y, arrowZ),
          isoPoint(0, 0, -isoArrow.length),
          isoPoint(isoArrow.spread, 0, 0),
        )}
      />
      <IsoFace points={cardOutline(y, bottom, tab)} />
      <IsoText
        plane={isoPlanes.front}
        at={isoPoint(text.x, y, text.z)}
        size={text.fontSize}
      >
        Aa
      </IsoText>
      {lines.map(line => (
        <IsoLine
          key={line.z}
          points={[
            isoPoint(text.x + 1, y, line.z),
            isoPoint(line.to, y, line.z),
          ]}
        />
      ))}
    </g>
  );
}
