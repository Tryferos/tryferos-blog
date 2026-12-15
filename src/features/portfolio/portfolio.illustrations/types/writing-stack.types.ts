import type { writingStack } from '../data/writing-stack.geometry';

export type WritingStackLayer =
  (typeof writingStack.layers)[keyof typeof writingStack.layers];
