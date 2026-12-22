import type { AnimationSequence } from 'motion/react';

import type { scenePhases } from '@/data/letter.motion';
import type { HelperGlance } from './letter-helper.types';

type Size = { width: number; height: number };

export type Point = { x: number; y: number };

export type Vector = { x: number; y: number; z: number };

export type ThrowPath = readonly [
  start: Vector,
  launch: Vector,
  climb: Vector,
  exit: Vector,
];

export type FlightOptions = { viewport: Size; paperWidth: number };

type HelperMeasurements = {
  unitPixels: number;
  sinkPixels: number;
  envelopeScale: number;
  paperCenter: Point;
};

export type SceneMeasurements = {
  tuckPixels: number;
  centerPixels: number;
  sealCenter: Point;
  helper: HelperMeasurements;
  flight: FlightOptions;
};

export type ScenePart = {
  phase: keyof typeof scenePhases;
  sequence: AnimationSequence;
  overhang?: AnimationSequence;
};

export type PlaybackOptions = {
  onGlance: (glance: HelperGlance) => void;
  onUpdate?: (seconds: number) => void;
};
