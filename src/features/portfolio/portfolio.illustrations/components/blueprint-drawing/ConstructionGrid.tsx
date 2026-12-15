import { blueprintGrid } from '../../data/blueprint.lines';
import type { BlueprintSheet } from '../../types/blueprint-sheet.types';

type Props = { sheet: BlueprintSheet };

export function ConstructionGrid({ sheet }: Props) {
  const minorId = `${sheet.id}-grid-minor`;
  const majorId = `${sheet.id}-grid-major`;
  const fadeId = `${sheet.id}-grid-fade`;
  const maskId = `${sheet.id}-grid-mask`;
  const minor = String(blueprintGrid.cell);
  const major = String(blueprintGrid.major);

  return (
    <g>
      <defs>
        <pattern
          id={minorId}
          width={blueprintGrid.cell}
          height={blueprintGrid.cell}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M${minor} 0H0V${minor}`}
            strokeWidth={blueprintGrid.minorStrokeWidth}
          />
        </pattern>
        <pattern
          id={majorId}
          width={blueprintGrid.major}
          height={blueprintGrid.major}
          patternUnits="userSpaceOnUse"
        >
          <rect
            width={blueprintGrid.major}
            height={blueprintGrid.major}
            fill={`url(#${minorId})`}
            stroke="none"
          />
          <path
            d={`M${major} 0H0V${major}`}
            strokeWidth={blueprintGrid.majorStrokeWidth}
          />
        </pattern>
        <radialGradient
          id={fadeId}
          cx={sheet.gridFocus.x}
          cy={sheet.gridFocus.y}
          r={
            Math.min(sheet.width, sheet.height) * blueprintGrid.fadeRadiusShare
          }
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId} className="mask-type-alpha">
          <rect
            width={sheet.width}
            height={sheet.height}
            fill={`url(#${fadeId})`}
            stroke="none"
          />
        </mask>
      </defs>
      <rect
        width={sheet.width}
        height={sheet.height}
        fill={`url(#${majorId})`}
        stroke="none"
        mask={`url(#${maskId})`}
        opacity={blueprintGrid.opacity}
      />
    </g>
  );
}
