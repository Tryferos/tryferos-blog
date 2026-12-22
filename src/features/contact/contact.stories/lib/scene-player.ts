import type { AnimationPlaybackControls } from 'motion/react';

import { helperGlances } from '@/data/letter-helper.motion';
import {
  playScene,
  shippingParts,
  signingParts,
} from '../../lib/scene-timeline/shipping-timeline';
import type { SceneMotion, SceneSnapshot } from '../types/scene-player.types';

const endToleranceSeconds = 0.001;

export function createScenePlayer() {
  const listeners = new Set<() => void>();
  let timeline: AnimationPlaybackControls | undefined;
  let snapshot: SceneSnapshot = {
    seconds: 0,
    duration: 0,
    speed: 1,
    isPlaying: true,
    isAtEnd: false,
    glance: helperGlances.greeting,
    phases: [],
  };

  function update(change: Partial<SceneSnapshot>) {
    snapshot = { ...snapshot, ...change };
    for (const listener of listeners) listener();
  }

  function moveTo(seconds: number) {
    const isAtEnd = seconds >= snapshot.duration - endToleranceSeconds;
    update({
      seconds,
      isAtEnd,
      isPlaying: snapshot.isPlaying && !isAtEnd,
    });
  }

  function seek(seconds: number) {
    if (timeline) timeline.time = seconds;
    moveTo(seconds);
  }

  function build({ scope, animate }: SceneMotion) {
    const desk = scope.current;
    const { seconds, speed, isPlaying } = snapshot;
    const scene = playScene(
      animate,
      [...signingParts(desk), ...shippingParts(desk)],
      {
        onGlance: glance => {
          update({ glance });
        },
        onUpdate: moveTo,
      },
    );
    timeline = scene.controls;
    timeline.pause();
    timeline.speed = speed;
    update({ duration: scene.seconds, phases: scene.phases });
    seek(Math.min(seconds, scene.seconds));
    if (isPlaying) timeline.play();
  }

  return {
    read: () => snapshot,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    mount: (motion: SceneMotion) => {
      let isMounted = true;
      void document.fonts.ready.then(() => {
        if (isMounted) build(motion);
      });
      return () => {
        isMounted = false;
        timeline?.stop();
        timeline = undefined;
      };
    },
    play: () => {
      if (snapshot.isAtEnd) seek(0);
      timeline?.play();
      update({ isPlaying: true });
    },
    pause: () => {
      timeline?.pause();
      update({ isPlaying: false });
    },
    seek,
    changeSpeed: (speed: number) => {
      if (timeline) timeline.speed = speed;
      update({ speed });
    },
  };
}
