import type { CSSProperties } from 'react';

import { sceneMotion } from '@/data/motion.tokens';

export const keyStyle: CSSProperties & Record<'--key-travel', string> = {
  '--key-travel': `${String(sceneMotion.press.travelPixels)}px`,
};
