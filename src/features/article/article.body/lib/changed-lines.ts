import { diffArrays } from 'diff';

import type { ChangedLine } from '../types/changed-line.types';

import { highlightedLines } from './highlighted-lines';

export async function changedLines(
  before: string,
  after: string,
  language: string,
) {
  'use cache';
  const [beforeLines, afterLines] = await Promise.all([
    highlightedLines(before, language),
    highlightedLines(after, language),
  ]);
  const changes = diffArrays(before.split('\n'), after.split('\n'));
  let beforeIndex = 0;
  let afterIndex = 0;

  return changes.flatMap((change): ChangedLine[] => {
    if (change.removed) {
      const lines = beforeLines.slice(beforeIndex, beforeIndex + change.count);
      beforeIndex += change.count;
      return lines.map(content => ({ variant: 'removed', content }));
    }

    const lines = afterLines.slice(afterIndex, afterIndex + change.count);
    afterIndex += change.count;
    if (change.added) {
      return lines.map(content => ({ variant: 'added', content }));
    }

    beforeIndex += change.count;
    return lines.map(content => ({ variant: 'default', content }));
  });
}

export function linesWithout(
  lines: ChangedLine[],
  hiddenVariant: 'added' | 'removed',
) {
  return lines
    .filter(line => line.variant !== hiddenVariant)
    .map(({ content }): ChangedLine => ({ variant: 'default', content }));
}
