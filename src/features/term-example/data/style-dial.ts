import type { UiStyle } from '@/types/vocabulary.types';

export const dialLabels: Record<UiStyle, string> = {
  minimalism: 'Minimal',
  swiss: 'Swiss',
  brutalism: 'Brutal',
  neobrutalism: 'Neobrutal',
  glassmorphism: 'Glass',
  neumorphism: 'Neumorph',
  skeuomorphism: 'Skeuo',
  flat: 'Flat',
};

export const halfTurnDegrees = 180;
export const fullTurnDegrees = 360;
export const degreesPerRadian = halfTurnDegrees / Math.PI;
export const centerRatio = 0.5;
export const dialDeadZonePixels = 12;
export const dialFlick = {
  smoothing: 0.6,
  heldMilliseconds: 80,
  minDegreesPerMillisecond: 0.25,
  millisecondsPerSecond: 1000,
};
export const dialStepsBySize = { small: 1, step: 1, large: 2 };
