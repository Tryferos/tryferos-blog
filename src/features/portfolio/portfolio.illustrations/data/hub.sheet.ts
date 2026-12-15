import type { BlueprintSheet } from '../types/blueprint-sheet.types';

export const hubSheet: BlueprintSheet = {
  id: 'hub',
  width: 300,
  height: 420,
  gridFocus: {
    x: 150,
    y: 190,
  },
  layers: {
    hatch: 'M72 312H94V270H120V326H72ZM228 312H206V270H180V326H228Z',
    knockout: 'M78 312H88V326H78ZM212 312H222V326H212Z',
    object:
      'M72 130a78 78 0 1 0 156 0a78 78 0 1 0 -156 0ZM94 130a56 56 0 1 0 112 0a56 56 0 1 0 -112 0ZM120 130a30 30 0 1 0 60 0a30 30 0 1 0 -60 0ZM212 130a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM178.5 188.02a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM111.5 188.02a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM78 130a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM111.5 71.98a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM178.5 71.98a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM78 312L78 326M88 312L88 326M212 312L212 326M222 312L222 326',
    thin: 'M11 16a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM7 16H25M16 7V25M279 404a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM275 404H293M284 395V413M124 130a26 26 0 1 0 52 0a26 26 0 1 0 -52 0ZM209 130H225M217 122V138M175.5 188.02H191.5M183.5 180.02V196.02M108.5 188.02H124.5M116.5 180.02V196.02M75 130H91M83 122V138M108.5 71.98H124.5M116.5 63.98V79.98M175.5 71.98H191.5M183.5 63.98V79.98M44 130L44 140M256 130L256 140M167.82 105.86L212 46H268M88.54 92.87L46 48H14M72 329L72 354M228 329L228 354M231 326L262 326M209 270L262 270M69 312L42 312M69 326L42 326M72 348L228 348M256 326L256 270M48 326L48 312M106 382L194 382',
    center:
      'M50 130L250 130M150 30L150 226M83 130a67 67 0 1 0 134 0a67 67 0 1 0 -134 0ZM150 256L150 338M83 306L83 332M217 306L217 332',
    hidden: '',
    projection:
      'M72 134L72 266M120 134L120 266M180 134L180 266M228 134L228 266',
    cut: 'M38 130L50 130M250 130L262 130',
    arrow:
      'M44 146L45.8 140L42.2 140ZM256 146L257.8 140L254.2 140ZM167.82 105.86L172.83 102.1L169.93 99.97ZM88.54 92.87L85.71 87.28L83.1 89.76ZM72 348L78 349.8L78 346.2ZM228 348L222 346.2L222 349.8ZM256 326L257.8 320L254.2 320ZM256 270L254.2 276L257.8 276ZM48 326L49.8 320L46.2 320ZM48 312L46.2 318L49.8 318Z',
  },
  labels: [
    {
      x: 44,
      y: 124,
      text: 'A',
      size: 'title',
      anchor: 'middle',
    },
    {
      x: 256,
      y: 124,
      text: 'A',
      size: 'title',
      anchor: 'middle',
    },
    {
      x: 214,
      y: 43,
      text: 'Ø60 THRU',
      size: 'label',
      anchor: 'start',
    },
    {
      x: 14,
      y: 45,
      text: '6× Ø10',
      size: 'label',
      anchor: 'start',
    },
    {
      x: 14,
      y: 56,
      text: 'EQ SP',
      size: 'caption',
      anchor: 'start',
      isMuted: true,
    },
    {
      x: 150.0,
      y: 344.0,
      text: 'Ø156',
      size: 'label',
      anchor: 'middle',
    },
    {
      x: 252.0,
      y: 298.0,
      text: '56',
      size: 'label',
      anchor: 'middle',
      rotate: -90,
    },
    {
      x: 44.0,
      y: 319.0,
      text: '14',
      size: 'label',
      anchor: 'middle',
      rotate: -90,
    },
    {
      x: 150,
      y: 378,
      text: 'SECTION A–A',
      size: 'title',
      anchor: 'middle',
    },
    {
      x: 150,
      y: 390,
      text: 'SCALE 2:1 · ALL DIMS IN MM',
      size: 'caption',
      anchor: 'middle',
      isMuted: true,
    },
  ],
};
