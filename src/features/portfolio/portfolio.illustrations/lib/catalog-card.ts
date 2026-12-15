import { vocabularyCatalog } from '../data/vocabulary-catalog.geometry';
import { isoPoint } from './isometric';

export function cardOutline(y: number, bottom: number, tab: number) {
  const { left, right, height, tabWidth, tabHeight } = vocabularyCatalog.card;
  const top = bottom + height;
  return [
    isoPoint(left, y, bottom),
    isoPoint(left, y, top),
    isoPoint(tab, y, top),
    isoPoint(tab, y, top + tabHeight),
    isoPoint(tab + tabWidth, y, top + tabHeight),
    isoPoint(tab + tabWidth, y, top),
    isoPoint(right, y, top),
    isoPoint(right, y, bottom),
  ];
}

export function frontRectangle(
  y: number,
  {
    left,
    right,
    bottom,
    top,
  }: Record<'left' | 'right' | 'bottom' | 'top', number>,
) {
  return [
    isoPoint(left, y, bottom),
    isoPoint(right, y, bottom),
    isoPoint(right, y, top),
    isoPoint(left, y, top),
    isoPoint(left, y, bottom),
  ];
}
