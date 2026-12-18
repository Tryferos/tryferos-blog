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

export const dialSweepDegrees = 240;
export const dialStartDegrees = -120;
const halfTurnDegrees = 180;
export const degreesPerRadian = halfTurnDegrees / Math.PI;
export const centerRatio = 0.5;
