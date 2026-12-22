import { throwMotion } from '@/data/letter-helper.motion';
import { letterFlight } from '@/data/letter.motion';
import type {
  FlightOptions,
  SceneMeasurements,
  ThrowPath,
  Vector,
} from '../../types/letter-scene.types';
import { heldPlane } from './held-plane';
import {
  add,
  cross,
  distance,
  mix,
  perpendicularTo,
  scale,
  unit,
} from './vector';

const middle = 0.5;
const cubicSlope = 3;
const matrixDecimals = 5;
const speedSampleSeconds = 0.004;
const facingViewer: Vector = { x: 0, y: 0, z: 1 };
const still: Vector = { x: 0, y: 0, z: 0 };

export function paperFlight({ flight, helper }: SceneMeasurements) {
  const { bankStrength, drag, noseTurnShare, seconds, worldUp } = letterFlight;
  const releasedAt = throwMotion.beats[throwMotion.releaseBeat].at;
  const holdAt = heldPlane(helper.unitPixels);
  const released = holdAt(releasedAt);
  const justBefore = holdAt(releasedAt - speedSampleSeconds);
  const handVelocity = scale(
    add(released.position, scale(justBefore.position, -1)),
    1 / speedSampleSeconds,
  );
  const path = throwPath(released.position, handVelocity, flight);

  function transformAt(time: number) {
    const isHeld = time < releasedAt;
    if (isHeld) {
      const { nose, position, raised } = holdAt(time);
      return toMatrix(nose, position, liftFrom(nose, still, raised));
    }
    const progress = Math.min(1, (time - releasedAt) / seconds);
    const travelled = progress * (1 + drag * (1 - progress));
    const { position, heading, turning } = along(path, travelled);
    const turned = smoothStep(progress / noseTurnShare);
    const nose = unit(mix(released.nose, heading, turned));
    const bank = scale(turning, bankStrength * turned);
    return toMatrix(nose, position, liftFrom(nose, bank, 1));
  }

  function liftFrom(nose: Vector, bank: Vector, raised: number) {
    const lift = unit(add(unit(perpendicularTo(nose, worldUp)), bank));
    return mix(facingViewer, lift, raised);
  }

  return { seconds: releasedAt + seconds, transformAt };
}

function throwPath(
  start: Vector,
  velocity: Vector,
  { viewport, paperWidth }: FlightOptions,
): ThrowPath {
  const { climbShare, drag, routes, seconds } = letterFlight;
  const isTall = viewport.height > viewport.width;
  const route = isTall ? routes.tall : routes.wide;
  const exit = toWorld(
    viewport.width * route.x + paperWidth * route.clearX,
    viewport.height * route.y - paperWidth * route.clearY,
    route.depth,
  );
  const carried =
    (distance(still, velocity) * seconds) / (cubicSlope * (1 + drag));
  const reach = Math.min(carried, viewport.width * route.reach);
  const launch = add(start, scale(unit(throwMotion.aim), reach));
  return [start, launch, mix(launch, exit, climbShare), exit];
}

function toWorld(screenX: number, screenY: number, depth: number): Vector {
  const zoom = (letterFlight.perspective + depth) / letterFlight.perspective;
  return { x: screenX * zoom, y: screenY * zoom, z: -depth };
}

function along([start, launch, climb, exit]: ThrowPath, share: number) {
  const first = mix(start, launch, share);
  const second = mix(launch, climb, share);
  const third = mix(climb, exit, share);
  const lead = mix(first, second, share);
  const follow = mix(second, third, share);
  const heading = unit(add(follow, scale(lead, -1)));
  const bend = add(add(first, third), scale(second, -1 / middle));
  return {
    position: mix(lead, follow, share),
    heading,
    turning: unit(perpendicularTo(heading, bend)),
  };
}

function smoothStep(value: number) {
  const share = Math.min(1, Math.max(0, value));
  return middle - middle * Math.cos(Math.PI * share);
}

function toMatrix(nose: Vector, at: Vector, lift: Vector) {
  const face = unit(perpendicularTo(nose, lift));
  const down = scale(nose, -1);
  const columns = [cross(down, face), down, face].flatMap(axis => [
    axis.x,
    axis.y,
    axis.z,
    0,
  ]);
  return `matrix3d(${[...columns, at.x, at.y, at.z, 1].map(value => value.toFixed(matrixDecimals)).join(',')})`;
}
