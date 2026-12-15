import { StackDimension } from './StackDimension';
import { StackLayer } from './StackLayer';
import { StackPage } from './StackPage';
import { IsoBox } from '../iso/IsoBox.shared';
import { IsoDotGrid } from '../iso/IsoDotGrid.shared';
import { IsoLine } from '../iso/IsoLine.shared';
import { writingStack as stack } from '../../data/writing-stack.geometry';
import { isoPoint } from '../../lib/isometric';

const { base, code, prose } = stack.layers;
const { thickness } = stack.plate;

export function WritingStack() {
  return (
    <svg viewBox={stack.viewBox} className="overflow-visible">
      <IsoDotGrid {...stack.grid} />
      <StackDimension />
      <StackLayer layer={base} below={undefined}>
        <BaseGrid top={base.level + thickness} />
      </StackLayer>
      {stack.blocks.map(block => (
        <IsoBox
          key={`${String(block.x)}:${String(block.y)}`}
          origin={isoPoint(block.x, block.y, base.level + thickness)}
          size={isoPoint(block.width, block.depth, block.height)}
        />
      ))}
      <StackLayer layer={code} below={base}>
        <CodeLines top={code.level + thickness} />
      </StackLayer>
      <StackLayer layer={prose} below={code}>
        <StackPage top={prose.level + thickness} />
      </StackLayer>
    </svg>
  );
}

type BaseGridProps = { top: number };

function BaseGrid({ top }: BaseGridProps) {
  const { width, depth } = stack.plate;
  const positions = Array.from(
    { length: width / stack.baseGridStep - 1 },
    (_, index) => (index + 1) * stack.baseGridStep,
  );
  return positions.map(position => (
    <g key={position}>
      <IsoLine
        points={[isoPoint(position, 0, top), isoPoint(position, depth, top)]}
        isDashed
      />
      <IsoLine
        points={[isoPoint(0, position, top), isoPoint(width, position, top)]}
        isDashed
      />
    </g>
  ));
}

type CodeLinesProps = { top: number };

function CodeLines({ top }: CodeLinesProps) {
  const { gutterFrom, gutterTo, start, lines } = stack.code;
  return lines.map(line => (
    <g key={line.y}>
      <IsoLine
        points={[
          isoPoint(gutterFrom, line.y, top),
          isoPoint(gutterTo, line.y, top),
        ]}
      />
      <IsoLine
        points={[
          isoPoint(start + line.indent, line.y, top),
          isoPoint(start + line.indent + line.length, line.y, top),
        ]}
      />
    </g>
  ));
}
