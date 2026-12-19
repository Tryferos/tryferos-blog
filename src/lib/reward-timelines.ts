import { stagger } from 'motion/react';
import type { AnimationSequence } from 'motion/react';

import {
  confettiMotion,
  orderCompletedBeats,
  sceneMotion,
} from '@/data/motion.tokens';
import { confettiBurst } from '@/lib/confetti-burst';
import { confettiPop } from '@/lib/confetti-pop';
import { scenePassSlugs } from '@/data/scene.devices';
import type {
  CelebrationBeats,
  PayBeats,
  SceneCue,
  SceneDevice,
  ScenePass,
} from '@/types/reward-scene.types';
import type { RewardScene } from '@/types/vocabulary.types';

const { ease, step, quick, rise } = sceneMotion;
const settle = { duration: step, ease };

const celebrations: Record<
  ScenePass,
  (device: SceneDevice, at: number) => AnimationSequence
> = { before: confettiPop, after: confettiBurst };

function part(name: string) {
  return `[data-part=${name}]`;
}

function payButton(beats: PayBeats): AnimationSequence {
  const spinning = beats.check - beats.press;
  return [
    [
      part('pay'),
      { scale: [1, sceneMotion.press.scale, 1] },
      { at: beats.press, ...settle },
    ],
    [
      part('pay-label'),
      { opacity: [1, 0] },
      { at: beats.press, duration: quick },
    ],
    [
      part('pay-spinner'),
      { opacity: [0, 1] },
      { at: beats.press, duration: quick },
    ],
    [
      part('pay-spinner'),
      { rotate: [0, sceneMotion.spinDegrees] },
      { at: beats.press, duration: spinning, ease: 'linear' },
    ],
    [
      part('pay-spinner'),
      { opacity: [1, 0] },
      { at: beats.check, duration: quick },
    ],
    [
      part('pay-success'),
      { opacity: [0, 1] },
      { at: beats.check, duration: quick },
    ],
    [
      part('pay-check'),
      { pathLength: [0, 1] },
      { at: beats.check + quick, ...settle },
    ],
  ];
}

function revealRows(at: number): AnimationSequence {
  return [
    [
      part('reveal'),
      { opacity: [0, 1], y: [rise, 0] },
      { at, ...settle, delay: stagger(sceneMotion.stagger) },
    ],
    [
      part('success-check'),
      { pathLength: [0, 1] },
      { at: at + step, ...settle },
    ],
  ];
}

function webOrderCompleted(pass: ScenePass): AnimationSequence {
  const { web } = orderCompletedBeats;
  return [
    ...payButton(web),
    [part('checkout'), { opacity: [1, 0] }, { at: web.swap, duration: quick }],
    [
      part('url-checkout'),
      { opacity: [1, 0] },
      { at: web.swap, duration: quick },
    ],
    [part('url-order'), { opacity: [0, 1] }, { at: web.swap, duration: quick }],
    [
      part('confirmation'),
      { opacity: [0, 1] },
      { at: web.swap, duration: quick },
    ],
    ...revealRows(web.swap + quick),
    ...celebrations[pass]('web', web.confetti),
  ];
}

function mobileOrderCompleted(pass: ScenePass): AnimationSequence {
  const { mobile } = orderCompletedBeats;
  const { pulse } = sceneMotion;
  return [
    [part('backdrop'), { opacity: [0, 1] }, { at: mobile.sheet, ...settle }],
    [part('sheet'), { opacity: [0, 1] }, { at: mobile.sheet, duration: 0 }],
    [
      part('sheet'),
      { y: [sceneMotion.hidden.sheet, '0%'] },
      { at: mobile.sheet, ...settle },
    ],
    ...payButton(mobile),
    [
      part('sheet'),
      { y: ['0%', sceneMotion.hidden.sheet] },
      { at: mobile.dismiss, ...settle },
    ],
    [
      part('sheet'),
      { opacity: [1, 0] },
      { at: mobile.dismiss + step, duration: 0 },
    ],
    [part('backdrop'), { opacity: [1, 0] }, { at: mobile.dismiss, ...settle }],
    [part('bag'), { opacity: [1, 0] }, { at: mobile.dismiss, duration: quick }],
    [
      part('status'),
      { opacity: [0, 1] },
      { at: mobile.dismiss, duration: quick },
    ],
    ...revealRows(mobile.dismiss + quick),
    [
      part('pulse'),
      { scale: [1, pulse.scale], opacity: [pulse.opacity, 0] },
      { at: mobile.pulse, duration: pulse.duration, ease },
    ],
    [
      part('banner'),
      { y: [sceneMotion.hidden.banner, '0%'] },
      { at: mobile.banner, ...settle },
    ],
    ...celebrations[pass]('mobile', mobile.confetti),
  ];
}

export const rewardTimelines: Record<
  RewardScene,
  Record<SceneDevice, (pass: ScenePass) => AnimationSequence>
> = {
  'order-completed': { web: webOrderCompleted, mobile: mobileOrderCompleted },
};

function celebrationCues(beats: CelebrationBeats, pass: ScenePass) {
  const isBefore = pass === scenePassSlugs.before;
  const cues: SceneCue[] = isBefore
    ? [
        { sound: 'orderSuccess', at: beats.check },
        { sound: 'confettiPop', at: beats.confetti },
      ]
    : [
        { sound: 'orderSuccess', at: beats.confetti },
        { sound: 'confetti', at: beats.confetti + confettiMotion.shimmerLag },
      ];
  return cues;
}

export const rewardCues: Record<
  RewardScene,
  Record<SceneDevice, (pass: ScenePass) => SceneCue[]>
> = {
  'order-completed': {
    web: pass => celebrationCues(orderCompletedBeats.web, pass),
    mobile: pass => celebrationCues(orderCompletedBeats.mobile, pass),
  },
};
