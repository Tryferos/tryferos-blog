import type { TargetAndTransition, Transition } from 'motion/react';

export const revealOffsetPixels = { header: 8, section: 12 };
export const headerToggleScrollPixels = 8;
export const arrowTrailSlidePixels = 2;
export const firstSectionDelaySeconds = 0.05;
export const sectionStaggerSeconds = 0.05;

export const codeVersionShown = { opacity: 1, filter: 'blur(0px)' };
export const codeVersionHidden = { opacity: 0, filter: 'blur(4px)' };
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
export const heartParticleTransition = {
  ease: heartEaseOut,
  delay: heartParticleDelaySeconds,
};
export const heartFloater = {
  rise: 44,
  spread: 28,
  startScale: 0.6,
  transition: { duration: 0.8, ease: heartEaseOut },
};
export const heartScoreBumpScale = 1.2;
export const heartNudgeDelayMilliseconds = 5000;
export const heartNudgeVisibleMilliseconds = 4000;
export const heartFlushDelayMilliseconds = 800;
export const heartBubbleHidden = { opacity: 0, x: -heartLift, scale: 0.8 };
export const heartBubbleExit = { opacity: 0, x: -heartNudge, scale: 0.9 };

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
const tapBounce = { squash: 0.85, overshoot: 1.12, tilt: 6 };
const tapBounceScale = [tapBounce.squash, tapBounce.overshoot, 1];
const tapBounceTransition = { duration: 0.3, ease: heartEaseOut };
export const heartTapBounce = {
  left: {
    keyframes: { scale: tapBounceScale, rotate: [0, -tapBounce.tilt, 0] },
    transition: tapBounceTransition,
  },
  right: {
    keyframes: { scale: tapBounceScale, rotate: [0, tapBounce.tilt, 0] },
    transition: tapBounceTransition,
  },
};

export const membraneWave = {
  pixelsPerSecond: 650,
  ringWidth: 40,
  decayPerSecond: 1.4,
  spread: 240,
  displacement: 14,
  lifetimeSeconds: 3.3,
};
export const membranePluckForce = 1;
export const tapComboTooltip = {
  rise: 40,
  startScale: 0.6,
  bumpScale: 1.25,
  follow: { type: 'spring', stiffness: 520, damping: 32 },
  bump: { type: 'spring', stiffness: 550, damping: 15 },
  exit: { duration: 0.5, ease: heartEaseOut },
} as const;

export const socialIconSpring = {
  type: 'spring',
  stiffness: 600,
  damping: 7,
  mass: 0.6,
} as const;
export const socialIconRest = { x: 0, y: 0, rotate: 0 };
export const socialIconHover = {
  githubTail: { rotate: 20 },
  linkedinStem: { x: 1 },
  linkedinBar: { rotate: 15, y: 1 },
  linkedinDot: { x: 2, y: -1 },
  xStroke: { rotate: 14 },
  xSlash: { rotate: -14 },
};
export const cvIconRest = { rotateZ: 0, rotateX: 0, rotateY: 0 };
export const cvIconHover = { rotateZ: 8, rotateX: 12, rotateY: 20 };
export const socialIconOrigin = {
  right: { originX: 1 },
  bottom: { originY: 1 },
};

const connectLift = 8;
const connectNudge = 4;
export const connectBubbleDelayMilliseconds = 5000;
export const connectBubbleVisibleMilliseconds = 10_000;
export const connectBubbleHidden = { opacity: 0, x: connectLift, scale: 0.8 };
export const connectBubbleShown = { opacity: 1, x: 0, scale: 1 };
export const connectBubbleExit = { opacity: 0, x: connectNudge, scale: 0.9 };

const sectionIllustrationMotion = {
  sequence: { staggerChildren: 0.09, delayChildren: 0.15 },
  rise: 14,
  fade: { duration: 0.4 },
  draw: {
    duration: 0.9,
    ease: [easeOutQuint.x1, easeOutQuint.y1, easeOutQuint.x2, easeOutQuint.y2],
  },
  pop: { type: 'spring', stiffness: 520, damping: 18 },
  cursorStart: { x: -44, y: 36 },
  cursorGlide: { type: 'spring', stiffness: 160, damping: 20 },
} as const;

export const sectionIllustrationVariants = {
  sequence: {
    hidden: {},
    shown: { transition: sectionIllustrationMotion.sequence },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: sectionIllustrationMotion.fade },
  },
  riseIn: {
    hidden: { opacity: 0, y: sectionIllustrationMotion.rise },
    shown: { opacity: 1, y: 0, transition: sectionIllustrationMotion.fade },
  },
  popIn: {
    hidden: { scale: 0 },
    shown: { scale: 1, transition: sectionIllustrationMotion.pop },
  },
  drawIn: {
    hidden: { pathLength: 0 },
    shown: { pathLength: 1, transition: sectionIllustrationMotion.draw },
  },
  glideIn: {
    hidden: { opacity: 0, ...sectionIllustrationMotion.cursorStart },
    shown: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: sectionIllustrationMotion.cursorGlide,
    },
  },
};

const termHighlightKeyframeAt = { shown: 0.1, fading: 0.75 };

export const termHighlightFlash = {
  animate: { opacity: [0, 1, 1, 0] },
  transition: {
    duration: 2.4,
    times: [
      0,
      termHighlightKeyframeAt.shown,
      termHighlightKeyframeAt.fading,
      1,
    ],
    ease: 'easeOut',
  },
} satisfies { animate: TargetAndTransition; transition: Transition };

export const termViewSettleMilliseconds = 600;
export const scrollAnchorLinePixels = 96;
export const pagePreviewOpenDelayMilliseconds = 100;
export const pagePreviewCloseDelayMilliseconds = 0;

export const mascotMotion = {
  excitedMilliseconds: 1600,
  navigateDelayMilliseconds: 500,
  spring: { type: 'spring', stiffness: 520, damping: 24 },
  emotePop: { type: 'spring', stiffness: 520, damping: 16 },
  swap: { duration: 0.2, ease: heartEaseOut },
  emoteFade: { duration: 1.5, ease: 'easeOut' },
  emoteOpacity: [0, 1, 1, 1, 1, 0],
  caretBlink: { duration: 1, ease: 'linear', repeat: Infinity },
  caretOpacity: [1, 1, 1, 0, 0, 0],
  blinkStaggerSeconds: 1.3,
  drawIn: { duration: 0.35, delay: 0.12, ease: heartEaseOut },
  hop: { duration: 0.45, ease: heartEaseOut },
  flight: { duration: 0.7, ease: heartEaseOut },
  squiggleFix: { duration: 0.4, delay: 0.2, ease: heartEaseOut },
  glance: { x: 2, y: -1 },
  ribbonSwayDegrees: 14,
  pinLift: { interested: -3, hop: -6 },
  planeStart: { x: -8, y: 14 },
} as const;
