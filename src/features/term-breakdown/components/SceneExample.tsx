'use client';

import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconRotateClockwise,
  IconVolume,
  IconVolumeOff,
} from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { IconButton } from '@/components/shared/IconButton';
import { Row } from '@/components/shared/Row';
import { RewardScene } from '@/components/reward-scene/RewardScene.shared';
import { Badge } from '@/components/ui/Badge';
import { analyticsEvents } from '@/data/analytics.events';
import { playbackStatuses } from '@/data/playback.statuses';
import { useRewardTimeline } from '@/hooks/useRewardTimeline';
import { track } from '@/lib/analytics';
import type { SceneDevice, ScenePass } from '@/types/reward-scene.types';
import type { RewardScene as RewardSceneSlug } from '@/types/vocabulary.types';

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
  const isPlaying = status === playbackStatuses.playing;

  function startPlayback(start: () => void) {
    start();
    track(analyticsEvents.sceneExamplePlayed, { scene, device, pass });
  }

  return (
    <Column gap="sm">
      <div className="relative rounded-2xl border bg-card p-2">
        <RewardScene ref={scope} scene={scene} device={device} pass={pass} />
        <Badge className="absolute top-3 left-3">{label}</Badge>
      </div>
      <Row gap="sm" className="items-center">
        <IconButton
          tooltip="Play"
          variant="outline"
          disabled={isReducedMotion || isPlaying}
          onClick={() => {
            startPlayback(play);
          }}
        >
          <IconPlayerPlayFilled />
        </IconButton>
        <IconButton
          tooltip="Pause"
          variant="outline"
          disabled={!isPlaying}
          onClick={pause}
        >
          <IconPlayerPauseFilled />
        </IconButton>
        <IconButton
          tooltip="Restart"
          variant="outline"
          disabled={isReducedMotion}
          onClick={() => {
            startPlayback(replay);
          }}
        >
          <IconRotateClockwise />
        </IconButton>
        <IconButton
          tooltip={isMuted ? 'Unmute' : 'Mute'}
          variant="outline"
          aria-pressed={isMuted}
          onClick={onToggleMute}
        >
          {isMuted ? <IconVolumeOff /> : <IconVolume />}
        </IconButton>
      </Row>
    </Column>
  );
}
