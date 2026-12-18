import type { CSSProperties } from 'react';

type Props = { percent: number };

export function Meter({ percent }: Props) {
  const meterStyle: CSSProperties & Record<'--meter-value', string> = {
    '--meter-value': `${String(percent)}%`,
  };
  return (
    <div data-part="meter" style={meterStyle}>
      <div data-part="meter-fill" />
      <div data-part="meter-thumb" />
    </div>
  );
}
