export function InkSlab() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 -z-10 size-full"
    >
      <filter id="ink-slab-edge" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.04 0.5"
          numOctaves={3}
          seed={7}
        />
        <feDisplacementMap in="SourceGraphic" scale="14" />
      </filter>
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        fill="var(--plate-ink)"
        filter="url(#ink-slab-edge)"
      />
      <g
        stroke="var(--plate-red)"
        strokeWidth="1.6"
        filter="url(#ink-slab-edge)"
      >
        <line x1="84" y1="97" x2="100" y2="97" />
        <line x1="90" y1="100" x2="99" y2="100" />
        <line x1="88" y1="4" x2="100" y2="4" />
      </g>
    </svg>
  );
}
