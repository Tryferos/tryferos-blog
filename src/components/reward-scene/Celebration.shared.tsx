import { scenePassSlugs } from '@/data/scene.devices';
import type { ScenePass } from '@/types/reward-scene.types';

import { ConfettiBurst } from './ConfettiBurst';
import { ConfettiPop } from './ConfettiPop';

type Props = { pass: ScenePass };

export function Celebration({ pass }: Props) {
  const isBefore = pass === scenePassSlugs.before;
  return isBefore ? <ConfettiPop /> : <ConfettiBurst />;
}
