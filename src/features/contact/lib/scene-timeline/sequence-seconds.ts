import type { AnimationSequence } from 'motion/react';

export function sequenceSeconds(sequence: AnimationSequence) {
  return Math.max(0, ...sequence.map(segmentEnd));
}

function segmentEnd(segment: AnimationSequence[number]) {
  const timing = Array.isArray(segment) ? segment.at(-1) : undefined;
  if (typeof timing !== 'object' || timing === null) return 0;
  const at = 'at' in timing ? Number(timing.at) : 0;
  const duration = 'duration' in timing ? Number(timing.duration) : 0;
  return at + duration;
}
