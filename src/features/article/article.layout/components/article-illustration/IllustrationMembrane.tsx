'use client';

import { useEffect, useEffectEvent, useRef } from 'react';

import { TapBursts } from './TapBursts';
import { TapComboTooltip } from './TapComboTooltip';
import { useTapCombo } from '../../hooks/useTapCombo';
import { startMembrane, type MembraneTap } from '../../lib/membrane';

type Props = { image: HTMLImageElement };

export function IllustrationMembrane({ image }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { combo, bursts, registerTap, removeBurst } = useTapCombo();
  const onTap = useEffectEvent((tap: MembraneTap) => {
    registerTap(tap);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    return canvas ? startMembrane(canvas, image, onTap) : undefined;
  }, [image]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full scale-110"
      />
      <TapBursts bursts={bursts} onBurstDone={removeBurst} />
      <TapComboTooltip combo={combo} />
    </>
  );
}
