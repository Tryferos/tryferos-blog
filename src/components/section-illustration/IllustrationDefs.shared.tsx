type Props = { slabEdge: string; columns: string; hatch: string };

export function IllustrationDefs({ slabEdge, columns, hatch }: Props) {
  return (
    <defs>
      <filter id={slabEdge} x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.05 0.6"
          numOctaves={3}
          seed={3}
        />
        <feDisplacementMap in="SourceGraphic" scale="10" />
      </filter>
      <pattern
        id={columns}
        width="26"
        height="240"
        patternUnits="userSpaceOnUse"
      >
        <line x1="1" y1="0" x2="1" y2="240" stroke="var(--plate-paper)" />
      </pattern>
      <pattern
        id={hatch}
        width="3"
        height="3"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="3" height="3" fill="var(--plate-sheet)" />
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="3"
          stroke="var(--plate-ink)"
          strokeWidth="1.1"
        />
      </pattern>
    </defs>
  );
}
