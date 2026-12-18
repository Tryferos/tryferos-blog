export type DialDrag = {
  lastAngle: number | undefined;
  rotation: number;
  travelled: number;
  labelIndex: number | undefined;
  velocity: number;
  lastTime: number;
};

export type DialDragOptions = {
  restRotation: number;
  detentAt: (rotation: number) => number;
  snap: (rotation: number) => number;
  onStep: (steps: number, rotation: number) => void;
  onRelease: (rotation: number) => void;
  onLabelClick: (index: number) => void;
};

export type DialSpin = {
  from: number;
  velocity: number;
  snap: (rotation: number) => number;
  onUpdate: (rotation: number) => void;
  onComplete: (rotation: number) => void;
};
