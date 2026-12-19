import { useAnimate, useMotionValue } from 'motion/react';
import type { Timeline } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { playbackStatuses } from '@/data/playback.statuses';
import { scenePassSlugs } from '@/data/scene.devices';
import { rewardCues, rewardTimelines } from '@/lib/reward-timelines';
import { playSceneSound } from '@/lib/scene-sounds';
import { primeSparkle } from '@/lib/sparkle-sound';
import type {
  PlaybackStatus,
  RewardTimelineOptions,
  SceneDevice,
} from '@/types/reward-scene.types';
import type { RewardScene } from '@/types/vocabulary.types';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener('change', onChange);
  return () => {
    preference.removeEventListener('change', onChange);
  };
}

export function useRewardTimeline(
  scene: RewardScene,
  device: SceneDevice,
  { isMuted = true, pass = scenePassSlugs.after }: RewardTimelineOptions = {},
) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const elapsedSeconds = useMotionValue(0);
  const timeline = useRef<Timeline>(null);
  const isMutedRef = useRef(isMuted);
  const [status, setStatus] = useState<PlaybackStatus>(playbackStatuses.ended);
  const isReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const isPaused = status === playbackStatuses.paused;

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => () => timeline.current?.stop(), []);

  const replay = () => {
    if (isReducedMotion) return;
    if (!isMutedRef.current) primeSparkle();
    timeline.current?.stop();
    elapsedSeconds.set(0);
    const created = animate(rewardTimelines[scene][device](pass), {
      onUpdate: time => {
        elapsedSeconds.set(Math.floor(time));
      },
      onComplete: () => {
        setStatus(playbackStatuses.ended);
      },
    });
    for (const cue of rewardCues[scene][device](pass)) {
      created.call(direction => {
        const isForward = direction === 1;
        if (isForward && !isMutedRef.current) playSceneSound(cue.sound);
      }, cue.at);
    }
    timeline.current = created;
    setStatus(playbackStatuses.playing);
  };

  const play = () => {
    if (!isPaused) {
      replay();
      return;
    }
    if (!isMutedRef.current) primeSparkle();
    timeline.current?.play();
    setStatus(playbackStatuses.playing);
  };

  const pause = () => {
    timeline.current?.pause();
    setStatus(playbackStatuses.paused);
  };

  return {
    scope,
    status,
    elapsedSeconds,
    isReducedMotion,
    play,
    pause,
    replay,
  };
}
