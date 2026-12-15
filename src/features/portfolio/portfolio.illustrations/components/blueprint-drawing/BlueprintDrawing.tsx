import { ConstructionGrid } from './ConstructionGrid';
import {
  blueprintHatch,
  blueprintStrokes,
  blueprintTextOpacity,
  blueprintTextSizes,
} from '../../data/blueprint.lines';
import type {
  BlueprintLabel,
  BlueprintSheet,
} from '../../types/blueprint-sheet.types';

type Props = { sheet: BlueprintSheet };

export function BlueprintDrawing({ sheet }: Props) {
  const { layers } = sheet;
  const hatchId = `${sheet.id}-hatch`;

  return (
    <svg
      viewBox={`0 0 ${String(sheet.width)} ${String(sheet.height)}`}
      fill="none"
      stroke="currentColor"
      className="h-auto w-full font-mono"
    >
      <defs>
        <pattern
          id={hatchId}
          width={blueprintHatch.spacing}
          height={blueprintHatch.spacing}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${String(blueprintHatch.angle)})`}
        >
          <path
            d={`M0 0V${String(blueprintHatch.spacing)}`}
            strokeWidth={blueprintHatch.strokeWidth}
          />
        </pattern>
      </defs>
      <ConstructionGrid sheet={sheet} />
      <path
        d={layers.hatch}
        fill={`url(#${hatchId})`}
        {...blueprintStrokes.object}
      />
      <path d={layers.knockout} stroke="none" className="fill-background" />
      <path d={layers.projection} {...blueprintStrokes.projection} />
      <path d={layers.center} {...blueprintStrokes.center} />
      <path d={layers.hidden} {...blueprintStrokes.hidden} />
      <path d={layers.thin} {...blueprintStrokes.thin} />
      <path d={layers.object} {...blueprintStrokes.object} />
      <path d={layers.cut} {...blueprintStrokes.cut} />
      <path d={layers.arrow} fill="currentColor" stroke="none" />
      <g fill="currentColor" stroke="none" letterSpacing="0.1em">
        {sheet.labels.map(label => (
          <BlueprintText
            key={`${label.text}-${String(label.x)}-${String(label.y)}`}
            label={label}
          />
        ))}
      </g>
    </svg>
  );
}

type BlueprintTextProps = { label: BlueprintLabel };

function BlueprintText({ label }: BlueprintTextProps) {
  const rotation =
    label.rotate === undefined
      ? undefined
      : `rotate(${String(label.rotate)} ${String(label.x)} ${String(label.y)})`;

  return (
    <text
      x={label.x}
      y={label.y}
      fontSize={blueprintTextSizes[label.size]}
      textAnchor={label.anchor}
      transform={rotation}
      opacity={label.isMuted === true ? blueprintTextOpacity.muted : undefined}
    >
      {label.text}
    </text>
  );
}
