'use client';

import { Column } from '@/components/shared/Column';
import { RewardScene } from '@/components/reward-scene/RewardScene.shared';
import { analyticsEvents } from '@/data/analytics.events';
import { useRewardTimeline } from '@/hooks/useRewardTimeline';
import { track } from '@/lib/analytics';
import type { SceneDevice, ScenePass } from '@/types/reward-scene.types';
import type { RewardScene as RewardSceneSlug } from '@/types/vocabulary.types';

import { SceneExamplePlayback } from './SceneExamplePlayback';

type Props = {
  scene: RewardSceneSlug;
  device: SceneDevice;
  pass: ScenePass;
  label: string;
  isMuted: boolean;
  onToggleMute: () => void;
};

export function SceneExample({
  scene,
  device,
  pass,
  label,
  isMuted,
  onToggleMute,
}: Props) {
  const {
    scope,
    status,
    elapsedSeconds,
    isReducedMotion,
    play,
    pause,
    replay,
  } = useRewardTimeline(scene, device, {
    isMuted,
    pass,
  });

  function startPlayback(start: () => void) {
    start();
    track(analyticsEvents.sceneExamplePlayed, { scene, device, pass });
  }

  return (
    <figure className="scene-console tactile-case" data-status={status}>
      <figcaption>{label}</figcaption>
      <Column gap="md">
        <div className="scene-display" data-device={device}>
          <RewardScene ref={scope} scene={scene} device={device} pass={pass} />
        </div>
        <SceneExamplePlayback
          label={label}
          status={status}
          elapsedSeconds={elapsedSeconds}
          isReducedMotion={isReducedMotion}
          isMuted={isMuted}
          onPlay={() => {
            startPlayback(play);
          }}
          onPause={pause}
          onRestart={() => {
            startPlayback(replay);
          }}
          onToggleMute={onToggleMute}
        />
      </Column>
    </figure>
  );
}
