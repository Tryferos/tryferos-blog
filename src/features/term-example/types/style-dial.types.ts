import type { ChangeDetails } from '@ui-sdk/core';

export type StyleDialOptions = {
  value?: number;
  defaultValue?: number;
  labels?: string[];
  onValueChange?: (
    value: number,
    details: ChangeDetails<'drag' | 'keyboard' | 'item-press'>,
  ) => void;
};

export type StyleDialState = {
  value: number;
  labels: string[];
  rotation: number;
  draft: number | null;
};

export type DialMarkProps = { value: string; index: number };

export type DialDrag = {
  from: number;
  isResting: boolean;
  stepDegrees: number;
  detentAt: (rotation: number) => number;
  onTurn: (rotation: number) => void;
  onDetent: (detent: number, event?: Event) => void;
  onSettle: (rotation: number) => void;
};

export type DialSpin = {
  from: number;
  velocity: number;
  snap: (rotation: number) => number;
  onUpdate: (rotation: number) => void;
  onComplete: (rotation: number) => void;
};
