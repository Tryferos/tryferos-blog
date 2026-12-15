import type { BlueprintSheet } from '@/types/blueprint-sheet.types';

export const vocabularySheet: BlueprintSheet = {
  id: 'vocabulary',
  width: 600,
  height: 160,
  gridFocus: { x: 340, y: 80 },
  layers: {
    hatch: 'M293 30H309L346 122H329Z M417 56H431V122H417Z',
    knockout: '',
    object: [
      'M256 122L293 30H309L346 122H329L320 99H282L273 122Z M287 86H315L301 49Z',
      'M417 56H431V122H417V112C411 120 403 124 392 124C373 124 358 109 358 89S373 54 392 54C403 54 411 58 417 66Z',
      'M417 89C417 76 408 67 395 67S373 76 373 89S382 111 395 111S417 102 417 89Z',
    ].join(' '),
    thin: [
      'M60 30H540 M30 122H565 M133 56H548',
      'M256 126V147 M346 126V147 M256 138H290 M312 138H346',
      'M232 30V69 M232 83V122 M458 56V82 M458 96V122',
      'M246 147L302 8 M356 147L300 8 M265 142L313 19 M337 142L289 19',
      'M360 89a35 35 0 1 0 70 0a35 35 0 1 0 -70 0Z',
      'M358 69V109 M373 54H403 M382 67H408 M417 76V102',
      'M143 76H190 M166 53V99 M150 76a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z',
      'M482 89H567 M510 60V118 M488 89a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z',
    ].join(' '),
    center: 'M301 0V160 M395 0V160 M327 89H478',
    hidden:
      'M33 76H143 M190 76H218 M256 30V122 M346 30V122 M431 30V56 M431 122V151',
    projection:
      'M0 99H282 M315 86H0 M358 0V160 M417 0V160 M8 16H578 M125 138H590 M210 8V151 M476 8V151',
    cut: 'M297 30H305 M285 99H317 M386 67H404',
    arrow: [
      'M256 138l7 -2v4Z M346 138l-7 -2v4Z M232 30l-2 7h4Z M232 122l-2 -7h4Z M458 56l-2 7h4Z M458 122l-2 -7h4Z',
      'M356 87h4v4h-4Z M390 52h4v4h-4Z M393 65h4v4h-4Z M415 87h4v4h-4Z',
      'M356 69a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M356 109a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M371 54a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M401 54a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
    ].join(' '),
  },
  labels: [
    { x: 232, y: 79, text: '92', size: 'label', anchor: 'middle' },
    { x: 458, y: 92, text: '66', size: 'label', anchor: 'middle' },
    { x: 301, y: 141, text: '90', size: 'label', anchor: 'middle' },
    { x: 184, y: 25, text: 'CAP HEIGHT', size: 'label', anchor: 'middle' },
    { x: 506, y: 51, text: 'X-HEIGHT', size: 'label', anchor: 'middle' },
    { x: 506, y: 133, text: 'BASELINE', size: 'label', anchor: 'middle' },
  ],
};
