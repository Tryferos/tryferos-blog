import type { blueprintTextSizes } from '../data/blueprint.lines';

type BlueprintLayer =
  | 'hatch'
  | 'knockout'
  | 'object'
  | 'thin'
  | 'center'
  | 'hidden'
  | 'projection'
  | 'cut'
  | 'arrow';

export type BlueprintLabel = {
  x: number;
  y: number;
  text: string;
  size: keyof typeof blueprintTextSizes;
  anchor: 'start' | 'middle';
  rotate?: number;
  isMuted?: boolean;
};

export type BlueprintSheet = {
  id: string;
  width: number;
  height: number;
  gridFocus: { x: number; y: number };
  layers: Record<BlueprintLayer, string>;
  labels: BlueprintLabel[];
};
