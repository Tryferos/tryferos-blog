import type { Vector } from '../../types/letter-scene.types';

export const noseUp: Vector = { x: 0, y: -1, z: 0 };

export function add(a: Vector, b: Vector): Vector {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function scale(vector: Vector, by: number): Vector {
  return { x: vector.x * by, y: vector.y * by, z: vector.z * by };
}

export function mix(from: Vector, to: Vector, share: number) {
  return add(scale(from, 1 - share), scale(to, share));
}

export function distance(a: Vector, b: Vector) {
  return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
}

export function unit(vector: Vector) {
  const length = Math.hypot(vector.x, vector.y, vector.z);
  return length === 0 ? vector : scale(vector, 1 / length);
}

export function perpendicularTo(axis: Vector, vector: Vector) {
  const along = axis.x * vector.x + axis.y * vector.y + axis.z * vector.z;
  return add(vector, scale(axis, -along));
}

export function cross(a: Vector, b: Vector): Vector {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}
