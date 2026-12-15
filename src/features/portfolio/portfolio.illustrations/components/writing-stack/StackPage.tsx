import { IsoLine } from '../iso/IsoLine.shared';
import { writingStack as stack } from '../../data/writing-stack.geometry';
import { isoPoint } from '../../lib/isometric';

type Props = { top: number };

export function StackPage({ top }: Props) {
  const { textFrom, heading, paragraph, caret, figure, ridge, side, sideFrom } =
    stack.page;
  const row = (from: number, to: number, y: number) => [
    isoPoint(from, y, top),
    isoPoint(to, y, top),
  ];
  return (
    <g>
      <IsoLine points={row(heading.from, heading.to, heading.y)} />
      <IsoLine
        points={row(heading.from, heading.to, heading.y + heading.gap)}
      />
      {paragraph.map(line => (
        <IsoLine key={line.y} points={row(textFrom, line.to, line.y)} />
      ))}
      <IsoLine
        points={[
          isoPoint(caret.x, caret.y, top),
          isoPoint(caret.x, caret.y, top + caret.height),
        ]}
      />
      <IsoLine
        points={[
          isoPoint(figure.left, figure.back, top),
          isoPoint(figure.right, figure.back, top),
          isoPoint(figure.right, figure.front, top),
          isoPoint(figure.left, figure.front, top),
          isoPoint(figure.left, figure.back, top),
        ]}
      />
      <IsoLine points={ridge.map(({ x, y }) => isoPoint(x, y, top))} />
      {side.map(line => (
        <IsoLine key={line.y} points={row(sideFrom, line.to, line.y)} />
      ))}
    </g>
  );
}
