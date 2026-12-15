import type { isoPlanes } from '../data/isometric.config';

export type IsoPoint = { x: number; y: number; z: number };
export type IsoPlane = (typeof isoPlanes)[keyof typeof isoPlanes];
