'use client';

import type { PointerEvent } from 'react';

import { playbackStatuses } from '@/data/playback.statuses';
import { useRewardTimeline } from '@/hooks/useRewardTimeline';
import type { RewardScene as RewardSceneSlug } from '@/types/vocabulary.types';

import { RewardScene } from './RewardScene.shared';

const mousePointer = 'mouse';

type Props = { scene: RewardSceneSlug };

export function HoverReplayScene({ scene }: Props) {
  const { scope, status, replay } = useRewardTimeline(scene, 'web');
  const isPlaying = status === playbackStatuses.playing;

  const replayOnHover = (event: PointerEvent) => {
    const isMouse = event.pointerType === mousePointer;
    if (isMouse && !isPlaying) replay();
  };

  return (
    <div onPointerEnter={replayOnHover}>
      <RewardScene ref={scope} scene={scene} device="web" />
    </div>
  );
}
