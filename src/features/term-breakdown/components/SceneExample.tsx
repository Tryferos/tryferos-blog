'use client';

import { Column } from '@/components/shared/Column';
import { RewardScene } from '@/components/reward-scene/RewardScene.shared';
import { Badge } from '@/components/ui/Badge';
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
  const { scope, status, isReducedMotion, play, pause, replay } =
    useRewardTimeline(scene, device, {
      isMuted,
      pass,
    });

  function startPlayback(start: () => void) {
    start();
    track(analyticsEvents.sceneExamplePlayed, { scene, device, pass });
  }

  return (
    <Column gap="md">
      <div className="relative rounded-2xl border bg-card p-2">
        <RewardScene ref={scope} scene={scene} device={device} pass={pass} />
        <Badge className="absolute top-3 left-3">{label}</Badge>
      </div>
      <SceneExamplePlayback
        label={label}
        status={status}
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
  );
}
