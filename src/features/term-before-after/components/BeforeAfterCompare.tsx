'use client';

import { IconArrowsHorizontal } from '@tabler/icons-react';
import { useState, type CSSProperties, type PointerEvent } from 'react';

import { Spacer } from '@/components/shared/Spacer';
import { Slider } from '@/components/ui/Slider';
import type { BeforeAfter } from '@/types/vocabulary.types';
import { cn } from 'cn';

import { compareSplit } from '../data/compare.config';
import { ThemedShot } from './ThemedShot';

type Props = { beforeAfter: BeforeAfter; termName: string };

export function BeforeAfterCompare({ beforeAfter, termName }: Props) {
  const [split, setSplit] = useState<number>(compareSplit.initial);
  const splitStyle: CSSProperties & Record<`--before-after-${string}`, string> =
    { '--before-after-split': `${String(split)}%` };

  function moveTo(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - bounds.left) / bounds.width;
    const next = share * compareSplit.max;
    setSplit(Math.min(compareSplit.max, Math.max(compareSplit.min, next)));
  }

  return (
    <div>
      <figure
        style={splitStyle}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          moveTo(event);
        }}
        onPointerMove={event => {
          const isDragging = event.currentTarget.hasPointerCapture(
            event.pointerId,
          );
          if (isDragging) moveTo(event);
        }}
        className="relative aspect-16/10 w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-xl border bg-muted select-none"
      >
        <ThemedShot
          image={beforeAfter.after}
          alt={`The landing page with ${termName.toLowerCase()} illustrations`}
          isPriority
        />
        <div className="before-after-clip absolute inset-0">
          <ThemedShot
            image={beforeAfter.before}
            alt="The landing page without illustrations"
            isPriority
          />
        </div>
        <CompareLabel className="left-3">Before</CompareLabel>
        <CompareLabel className="right-3">After</CompareLabel>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-(--before-after-split) w-px -translate-x-1/2 bg-foreground/70"
        >
          <span className="absolute top-1/2 left-1/2 flex size-9 -translate-1/2 items-center justify-center rounded-full border bg-background text-foreground shadow-md">
            <IconArrowsHorizontal className="size-4" />
          </span>
        </div>
      </figure>
      <Spacer size="sm" />
      <div className="mx-auto max-w-xs">
        <Slider
          value={split}
          min={compareSplit.min}
          max={compareSplit.max}
          onValueChange={value => {
            const [next = split] = [value].flat();
            setSplit(next);
          }}
          aria-label="Move the divider between before and after"
        />
      </div>
    </div>
  );
}

type CompareLabelProps = { className: string; children: string };

function CompareLabel({ className, children }: CompareLabelProps) {
  return (
    <span
      className={cn(
        'pointer-events-none absolute top-3 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium backdrop-blur-sm',
        className,
      )}
    >
      {children}
    </span>
  );
}
