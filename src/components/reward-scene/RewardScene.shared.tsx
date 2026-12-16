import type { ComponentType, Ref } from 'react';

import { scenePassSlugs } from '@/data/scene.devices';
import type { SceneDevice, ScenePass } from '@/types/reward-scene.types';
import type { RewardScene as RewardSceneSlug } from '@/types/vocabulary.types';

import { OrderCompletedMobile } from './order-completed/OrderCompletedMobile';
import { OrderCompletedWeb } from './order-completed/OrderCompletedWeb';

const scenes: Record<
  RewardSceneSlug,
  Record<SceneDevice, ComponentType<{ pass: ScenePass }>>
> = {
  'order-completed': { web: OrderCompletedWeb, mobile: OrderCompletedMobile },
};

type Props = {
  scene: RewardSceneSlug;
  device: SceneDevice;
  pass?: ScenePass;
  ref?: Ref<HTMLDivElement>;
};

export function RewardScene({
  scene,
  device,
  pass = scenePassSlugs.after,
  ref,
}: Props) {
  const Scene = scenes[scene][device];
  return (
    <div
      ref={ref}
      aria-hidden
      className="reward-scene-stage relative aspect-5/3 w-full overflow-hidden rounded-lg bg-plate-paper select-none"
    >
      <div className="reward-scene-canvas absolute inset-0 font-sans text-foreground">
        <Scene pass={pass} />
      </div>
    </div>
  );
}
