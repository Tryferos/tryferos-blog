import type { Transition } from 'motion/react';

import {
  heartEaseInOut,
  heartEaseOut,
  mascotDelaySeconds,
  mascotLift,
  mascotSeconds,
} from '@/data/motion.tokens';

const hopTimes = {
  start: 0,
  crouch: 0.1,
  launch: 0.28,
  peak: 0.48,
  land: 0.72,
};
const blinks = [
  { at: 0, scaleY: 1 },
  { at: 0.01, scaleY: 0.1 },
  { at: 0.025, scaleY: 1 },
  { at: 0.42, scaleY: 1 },
  { at: 0.43, scaleY: 0.1 },
  { at: 0.445, scaleY: 1 },
  { at: 0.46, scaleY: 0.1 },
  { at: 0.475, scaleY: 1 },
];
const inhale = { scaleX: 0.985, scaleY: 1.035 };
const rippleOpacity = 0.7;

const millisecondsPerSecond = 1000;
const finalPoseHoldMilliseconds = 100;

export const mascotPhaseMilliseconds = {
  navigateDelay:
    mascotSeconds.hop * millisecondsPerSecond + finalPoseHoldMilliseconds,
  excited: 1600,
  fidget: 1300,
  drowsy: 3000,
  idle: { base: 5000, stagger: 2600 },
  linger: { base: 14_000, stagger: 3100 },
};

export const mascotShift = {
  type: 'spring',
  stiffness: 460,
  damping: 24,
} as const;
export const mascotMorph = {
  duration: mascotSeconds.morph,
  ease: heartEaseOut,
};
export const mascotFidget = {
  duration: mascotSeconds.fidget,
  ease: 'easeInOut',
} as const;
export const mascotHop: Transition = {
  duration: mascotSeconds.hop,
  times: [
    hopTimes.start,
    hopTimes.crouch,
    hopTimes.launch,
    hopTimes.peak,
    hopTimes.land,
    1,
  ],
  ease: ['easeOut', 'easeOut', 'easeOut', 'easeIn', 'easeOut'],
};

export const mascotBreath = {
  keyframes: {
    scaleX: [1, inhale.scaleX, 1],
    scaleY: [1, inhale.scaleY, 1],
  },
  transition: {
    duration: mascotSeconds.breath,
    ease: 'easeInOut',
    repeat: Infinity,
  } as const,
};
export const mascotBlink = {
  keyframes: { scaleY: [...blinks.map(frame => frame.scaleY), 1] },
  transition: {
    duration: mascotSeconds.blink,
    times: [...blinks.map(frame => frame.at), 1],
    ease: heartEaseInOut,
    repeat: Infinity,
  },
  delay: { base: mascotDelaySeconds.blink, stagger: 1.3 },
};

export const mascotEmote = {
  hidden: { opacity: 0, scale: 0.4, y: mascotLift },
  shown: { opacity: 1, scale: 1, y: 0 },
  exit: {
    opacity: 0,
    y: -mascotLift,
    transition: { duration: mascotSeconds.emoteExit },
  },
  transition: { type: 'spring', stiffness: 520, damping: 18 },
  delay: mascotDelaySeconds.emote,
  stagger: 0.06,
} as const;
export const mascotCheckDraw = {
  duration: mascotSeconds.checkDraw,
  delay: mascotDelaySeconds.checkDraw,
  ease: heartEaseOut,
};
export const mascotRipple = {
  hidden: { opacity: 0, scale: 0.4 },
  spread: { opacity: [0, rippleOpacity, 0], scale: 2.4 },
  transition: { duration: mascotSeconds.ripple, ease: heartEaseOut },
  delay: mascotDelaySeconds.ripple,
  stagger: 0.16,
};
export const mascotSnore = {
  hidden: { opacity: 0, y: mascotLift },
  drift: { opacity: [0, 1, 1, 0], y: [mascotLift, -mascotLift] },
  transition: { duration: mascotSeconds.snore, ease: 'easeInOut' } as const,
  delay: mascotDelaySeconds.snore,
  stagger: 1.5,
};
export const mascotThrow = { bounceStiffness: 260, bounceDamping: 14 };
export const mascotReturn = { bounceStiffness: 400, bounceDamping: 40 };
