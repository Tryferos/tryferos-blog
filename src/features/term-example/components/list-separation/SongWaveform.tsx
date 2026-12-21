'use client';

import { useId } from 'react';

const maxLevel = 9;
const bar = { width: 2, step: 3, radius: 1 };
const waveform = { height: 20, centreShare: 0.5 };
const marker = { width: 1 };

type Props = { levels: string; progress: number };

export function SongWaveform({ levels, progress }: Props) {
  const clipId = useId();
  const bars = levels.split('').map((level, index) => {
    const height = Math.max(
      bar.width,
      (Number(level) / maxLevel) * waveform.height,
    );
    return {
      x: index * bar.step,
      y: (waveform.height - height) * waveform.centreShare,
      height,
    };
  });
  const width = bars.length * bar.step - (bar.step - bar.width);
  const hasStarted = progress > 0;
  const markerX = Math.min(width - marker.width, width * progress);
  const barShapes = bars.map(({ x, y, height }) => (
    <rect
      key={x}
      x={x}
      y={y}
      width={bar.width}
      height={height}
      rx={bar.radius}
    />
  ));
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${String(width)} ${String(waveform.height)}`}
      className="h-5 w-15"
    >
      <clipPath id={clipId}>
        <rect width={width * progress} height={waveform.height} />
      </clipPath>
      <g className="fill-muted-foreground/60">{barShapes}</g>
      <g clipPath={`url(#${clipId})`} className="fill-primary">
        {barShapes}
      </g>
      {hasStarted && (
        <rect
          x={markerX}
          width={marker.width}
          height={waveform.height}
          className="fill-primary"
        />
      )}
    </svg>
  );
}
