import type {
  membraneEvents,
  membranePhases,
} from '../data/illustration-membrane.config';
import type { Gpu, Surface, Texture, Effect } from 'vgpu';

export type Point = { x: number; y: number };

export type Pluck = Point & { startedAt: number; force: number };

export type Scene = {
  gpu: Gpu;
  canvasSurface: Surface;
  illustration: Texture;
  membrane: Effect;
};

export type MembraneTap = { pageX: number; pageY: number };

export type MembranePhase =
  (typeof membranePhases)[keyof typeof membranePhases];
export type MembraneEvent =
  (typeof membraneEvents)[keyof typeof membraneEvents];
