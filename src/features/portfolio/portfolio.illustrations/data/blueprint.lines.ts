export const blueprintStrokes = {
  object: { strokeWidth: 1 },
  thin: { strokeWidth: 0.6 },
  center: { strokeWidth: 0.6, strokeDasharray: '14 3 2 3' },
  hidden: { strokeWidth: 0.6, strokeDasharray: '4 3' },
  projection: { strokeWidth: 0.6, strokeDasharray: '1 4' },
  cut: { strokeWidth: 2 },
};

export const blueprintTextSizes = { caption: 5.5, label: 7, title: 9 };

export const blueprintTextOpacity = { muted: 0.7 };

export const blueprintHatch = { spacing: 4, angle: 45, strokeWidth: 0.6 };

export const blueprintGrid = {
  cell: 10,
  major: 50,
  minorStrokeWidth: 0.3,
  majorStrokeWidth: 0.6,
  opacity: 0.35,
  fadeRadiusShare: 0.5,
};
