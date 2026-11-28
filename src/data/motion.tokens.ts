const hidden = { opacity: 0 };
const shown = { opacity: 1, y: 0 };

export const headerReveal = {
  initial: { ...hidden, y: 8 },
  animate: shown,
};

export const sectionReveal = {
  initial: { ...hidden, y: 12 },
  animate: shown,
};

export const firstSectionDelaySeconds = 0.05;
export const sectionStaggerSeconds = 0.05;

export const codeVersionShown = { opacity: 1, filter: 'blur(0px)' };
export const codeVersionHidden = { opacity: 0, filter: 'blur(6px)' };
export const codeVersionSwitchSeconds = 0.3;
export const selectedSegmentTransition = {
  type: 'spring',
  bounce: 0.15,
  duration: 0.3,
} as const;

export const copyIconShown = { opacity: 1, scale: 1, filter: 'blur(0px)' };
export const copyIconHidden = { opacity: 0, scale: 0.6, filter: 'blur(4px)' };
const easeOutQuint = { x1: 0.22, y1: 1, x2: 0.36, y2: 1 };

export const copyIconTransition = {
  duration: 0.3,
  ease: [easeOutQuint.x1, easeOutQuint.y1, easeOutQuint.x2, easeOutQuint.y2],
} as const;
export const copiedConfirmationMilliseconds = 3000;

export const illustrationHidden = { opacity: 0 };
export const illustrationShown = { opacity: 1 };
export const illustrationRevealTransition = {
  duration: 0.4,
  ease: [easeOutQuint.x1, easeOutQuint.y1, easeOutQuint.x2, easeOutQuint.y2],
} as const;

const easeOutQuart = { x1: 0.23, y1: 1, x2: 0.32, y2: 1 };
const easeInOutQuart = { x1: 0.77, y1: 0, x2: 0.175, y2: 1 };
const heartEaseOut = [
  easeOutQuart.x1,
  easeOutQuart.y1,
  easeOutQuart.x2,
  easeOutQuart.y2,
] as const;
const heartEaseInOut = [
  easeInOutQuart.x1,
  easeInOutQuart.y1,
  easeInOutQuart.x2,
  easeInOutQuart.y2,
] as const;
const heartLift = 8;
const heartNudge = 4;

export const heartPopSpring = {
  type: 'spring',
  stiffness: 500,
  damping: 22,
} as const;
export const heartBounceSpring = {
  type: 'spring',
  stiffness: 550,
  damping: 15,
} as const;
export const heartLiquidSpring = {
  type: 'spring',
  stiffness: 240,
  damping: 16,
} as const;
export const heartWaveLoop = {
  duration: 2.4,
  ease: 'linear',
  repeat: Infinity,
} as const;

const glance = { center: 0, left: -4, right: 4 };
const glanceTimes = {
  holdCenter: 0.3,
  reachLeft: 0.34,
  holdLeft: 0.46,
  backFromLeft: 0.5,
  holdCenterAgain: 0.75,
  reachRight: 0.79,
  holdRight: 0.9,
  backFromRight: 0.94,
};
export const heartEyeWander = {
  x: [
    glance.center,
    glance.center,
    glance.left,
    glance.left,
    glance.center,
    glance.center,
    glance.right,
    glance.right,
    glance.center,
  ],
  transition: {
    duration: 7,
    ease: heartEaseInOut,
    repeat: Infinity,
    times: [
      0,
      glanceTimes.holdCenter,
      glanceTimes.reachLeft,
      glanceTimes.holdLeft,
      glanceTimes.backFromLeft,
      glanceTimes.holdCenterAgain,
      glanceTimes.reachRight,
      glanceTimes.holdRight,
      glanceTimes.backFromRight,
    ],
  },
};

const blink = { closedEye: 0.1, closeAt: 0.92, shutAt: 0.96 };
export const heartBlink = {
  scaleY: [1, 1, blink.closedEye, 1],
  transition: {
    duration: 3.6,
    ease: heartEaseInOut,
    repeat: Infinity,
    times: [0, blink.closeAt, blink.shutAt, 1],
  },
};
export const heartTapSquash = { x: 1.3, y: 0.3 };
export const heartFlash = {
  from: 0.3,
  to: 1.6,
  opacity: 0.5,
  transition: { duration: 0.4, ease: heartEaseOut },
};
export const heartRing = {
  from: 0.5,
  to: 2.8,
  transition: { duration: 0.95, ease: heartEaseOut },
};
export const heartParticleScale = { min: 0.5, spread: 0.8, overshoot: 1.2 };
export const heartParticleSeconds = { min: 0.55, spread: 0.35 };
export const heartParticleDistance = { min: 44, spread: 56 };
const heartParticleDelaySeconds = 0.06;
export function heartParticleTransition(duration: number) {
  return { duration, ease: heartEaseOut, delay: heartParticleDelaySeconds };
}
export const heartFloater = {
  rise: 44,
  spread: 28,
  startScale: 0.6,
  transition: { duration: 0.8, ease: heartEaseOut },
};
export const heartScoreBumpScale = 1.2;
export const heartPillHidden = { opacity: 0, y: -heartLift, scale: 0.5 };
export const heartPillExit = { opacity: 0, y: -heartLift, scale: 0.7 };
export const heartScoreVisibleMilliseconds = 1400;
export const heartNudgeDelayMilliseconds = 5000;
export const heartNudgeVisibleMilliseconds = 4000;
export const heartFlushDelayMilliseconds = 800;
export const heartBubbleHidden = { opacity: 0, x: -heartLift, scale: 0.8 };
export const heartBubbleExit = { opacity: 0, x: -heartNudge, scale: 0.9 };

const wave = {
  firstSwing: -16,
  secondSwing: 14,
  thirdSwing: -12,
  fourthSwing: 10,
  lastSwing: -6,
  firstHop: -4,
  secondHop: -3,
  lastHop: -1,
};
export const heartWaveKeyframes = {
  rotate: [
    0,
    wave.firstSwing,
    wave.secondSwing,
    wave.thirdSwing,
    wave.fourthSwing,
    wave.lastSwing,
    0,
  ],
  y: [0, wave.firstHop, 0, wave.secondHop, 0, wave.lastHop, 0],
};
export const heartNudgeWave = { duration: 1.4, ease: heartEaseInOut };

const fillBounce = {
  squash: 0.75,
  overshoot: 1.3,
  settle: 0.95,
  tiltLeft: -10,
  tiltRight: 8,
};
export const heartFillBounce = {
  keyframes: {
    scale: [fillBounce.squash, fillBounce.overshoot, fillBounce.settle, 1],
    rotate: [0, fillBounce.tiltLeft, fillBounce.tiltRight, 0],
  },
  transition: { duration: 0.55, ease: heartEaseOut },
};
export const heartTapTilt = 6;
const tapBounce = { squash: 0.85, overshoot: 1.12 };
export function heartTapBounce(tilt: number) {
  return {
    keyframes: {
      scale: [tapBounce.squash, tapBounce.overshoot, 1],
      rotate: [0, tilt, 0],
    },
    transition: { duration: 0.3, ease: heartEaseOut },
  };
}
