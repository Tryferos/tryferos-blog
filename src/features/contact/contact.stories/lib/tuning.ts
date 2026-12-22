import { helperArms } from '@/data/letter-helper.geometry';
import { helperMotion, throwMotion } from '@/data/letter-helper.motion';
import {
  letterFlight,
  letterMotion,
  stamperMotion,
} from '@/data/letter.motion';

const separator = '_';
const tunables = {
  letterMotion,
  stamperMotion,
  throwMotion,
  helperMotion,
  letterFlight,
  helperArms,
};
const fineStep = 0.01;
const coarseStep = 0.5;
const coarseFrom = 5;

export const shippedTuning = Object.fromEntries(numbersIn(tunables));

export const tuningControls = Object.fromEntries(
  Object.entries(shippedTuning).map(([key, value]) => {
    const [category, ...path] = key.split(separator);
    const isCoarse = Math.abs(value) >= coarseFrom;
    return [
      key,
      {
        name: path.join('.'),
        control: { type: 'number', step: isCoarse ? coarseStep : fineStep },
        table: { category },
      } as const,
    ];
  }),
);

export function applyTuning(tuning: Record<string, number>) {
  for (const [key, value] of Object.entries(tuning)) {
    const path = key.split(separator);
    const leaf = path.pop();
    const owner = path.reduce<unknown>(
      (parent, name) => (isBranch(parent) ? parent[name] : undefined),
      tunables,
    );
    if (leaf !== undefined && isBranch(owner)) owner[leaf] = value;
  }
}

export function describeChanges(tuning: Record<string, number>) {
  return Object.entries(tuning)
    .filter(([key, value]) => shippedTuning[key] !== value)
    .map(
      ([key, value]) =>
        `${key.replaceAll(separator, '.')}: ${String(shippedTuning[key])} → ${String(value)}`,
    );
}

function numbersIn(
  branch: Record<string, unknown>,
  prefix: string[] = [],
): [string, number][] {
  return Object.entries(branch).flatMap(([name, value]) => {
    const path = [...prefix, name];
    if (typeof value === 'number') {
      return [[path.join(separator), value] satisfies [string, number]];
    }
    return isBranch(value) ? numbersIn(value, path) : [];
  });
}

function isBranch(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
