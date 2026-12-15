import {
  isoPlanes,
  isoPrecision,
  isoProjection,
} from '../data/isometric.config';
import type { IsoPlane, IsoPoint } from '../types/isometric.types';

const { cos30, sin30 } = isoProjection;
const half = 0.5;

export function midway(from: number, to: number) {
  return (from + to) * half;
}

export function isoPoint(x: number, y: number, z: number): IsoPoint {
  return { x, y, z };
}

export function project({ x, y, z }: IsoPoint) {
  return { x: (x - y) * cos30, y: (x + y) * sin30 - z };
}

export function offset(point: IsoPoint, by: IsoPoint): IsoPoint {
  return isoPoint(point.x + by.x, point.y + by.y, point.z + by.z);
}

function scale(point: IsoPoint, factor: number): IsoPoint {
  return isoPoint(point.x * factor, point.y * factor, point.z * factor);
}

export function pointsOf(points: readonly IsoPoint[]) {
  return points
    .map(point => {
      const { x, y } = project(point);
      return `${x.toFixed(isoPrecision.point)},${y.toFixed(isoPrecision.point)}`;
    })
    .join(' ');
}

export function boxFaces(origin: IsoPoint, size: IsoPoint) {
  const corner = (x: number, y: number, z: number) =>
    offset(origin, isoPoint(x, y, z));
  const { x: width, y: depth, z: height } = size;
  return {
    top: [
      corner(0, 0, height),
      corner(width, 0, height),
      corner(width, depth, height),
      corner(0, depth, height),
    ],
    front: [
      corner(0, depth, 0),
      corner(width, depth, 0),
      corner(width, depth, height),
      corner(0, depth, height),
    ],
    side: [
      corner(width, 0, 0),
      corner(width, depth, 0),
      corner(width, depth, height),
      corner(width, 0, height),
    ],
    hidden: [corner(0, depth, 0), corner(0, 0, 0), corner(width, 0, 0)],
  };
}

export function arrowhead(tip: IsoPoint, back: IsoPoint, spread: IsoPoint) {
  const base = offset(tip, back);
  return [offset(base, spread), tip, offset(base, scale(spread, -1))];
}

export function floorGrid(from: number, to: number, step: number) {
  const values = Array.from(
    { length: Math.floor((to - from) / step) + 1 },
    (_, index) => from + index * step,
  );
  return values.flatMap(x => values.map(y => isoPoint(x, y, 0)));
}

const planeAxes = {
  [isoPlanes.front]: [cos30, sin30, 0, 1],
  [isoPlanes.side]: [cos30, -sin30, 0, 1],
  [isoPlanes.floor]: [cos30, sin30, -cos30, sin30],
};

export function planeMatrix(plane: IsoPlane, at: IsoPoint) {
  const { x, y } = project(at);
  const values = [...planeAxes[plane], x, y].map(value =>
    value.toFixed(isoPrecision.matrix),
  );
  return `matrix(${values.join(' ')})`;
}
