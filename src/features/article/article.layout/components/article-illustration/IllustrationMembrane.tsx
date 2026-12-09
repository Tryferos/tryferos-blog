'use client';

import { useEffect, useEffectEvent, useRef } from 'react';

import { TapComboTooltip } from './TapComboTooltip';
import { useTapCombo } from '../../hooks/useTapCombo';
import { startMembrane } from '../../lib/membrane';
import type { MembraneTap } from '../../types/membrane.types';

type Props = { image: HTMLImageElement };

export function IllustrationMembrane({ image }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { combo, registerTap } = useTapCombo();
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
      <TapComboTooltip combo={combo} />
    </>
  );
}
