'use client';

import { useAnimate } from 'motion/react';
import { useState } from 'react';

import { type Burst, createBurst } from './heart-burst';
import { fillOf } from './heart-fill';
import { createFloater, type Floater } from './heart-floater';
import { playHeartBurst, playHeartTap } from './heart-sound';
import { HeartBurst } from './HeartBurst';
import { HeartCount } from './HeartCount';
import { HeartFloaters } from './HeartFloaters';
import { HeartMascot } from './HeartMascot';
import { HeartNudge } from './HeartNudge';
import { useArticleHearts } from './useArticleHearts';
import { useHeartNudge } from './useHeartNudge';
import { heartsToFill } from '@/data/article-hearts.config';
import {
  heartFillBounce,
  heartNudgeWave,
  heartTapBounce,
  heartTapTilt,
  heartWaveKeyframes,
} from '@/data/motion.tokens';

const fillBuzz = { first: 12, pause: 40, echo: 24 };
const vibration = {
  tap: 8,
  fill: [fillBuzz.first, fillBuzz.pause, fillBuzz.echo],
};
const tiltSides = 2;

type Props = { articleSlug: string; articleTitle: string };

export function ArticleHeart({ articleSlug, articleTitle }: Props) {
  const hearts = useArticleHearts(articleSlug);
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const isNudging = useHeartNudge(hearts?.isUntouched ?? false, () => {
    void animate(scope.current, heartWaveKeyframes, heartNudgeWave);
  });

  if (!hearts) return null;

  const isFull = hearts.taps >= heartsToFill;
  const isHappy = bursts.length > 0 || isFull || isNudging;
  const total = String(hearts.total);
  const label = isFull
    ? `You loved ${articleTitle}, ${total} hearts`
    : `Give ${articleTitle} a heart, ${total} so far`;

  function tap() {
    if (!hearts || isFull) return;
    const nextTaps = hearts.taps + 1;
    const isFilled = nextTaps === heartsToFill;
    hearts.tap();
    setFloaters(current => [...current, createFloater()]);
    playHeartTap(nextTaps);
    vibrate(isFilled ? vibration.fill : vibration.tap);
    if (isFilled) {
      playHeartBurst();
      setBursts(current => [...current, createBurst()]);
    }
    const isOddTap = nextTaps % tiltSides === 1;
    const tilt = isOddTap ? -heartTapTilt : heartTapTilt;
    const bounce = isFilled ? heartFillBounce : heartTapBounce(tilt);
    void animate(scope.current, bounce.keyframes, bounce.transition);
  }

  return (
    <div className="flex w-fit flex-col items-center">
      <div className="relative">
        <button
          type="button"
          onClick={tap}
          aria-label={label}
          className="relative flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full transition-colors outline-none hover:bg-accent select-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {bursts.map(burst => (
            <HeartBurst
              key={burst.id}
              burst={burst}
              onDone={() => {
                setBursts(current =>
                  current.filter(({ id }) => id !== burst.id),
                );
              }}
            />
          ))}
          <span ref={scope} className="relative block size-8">
            <HeartMascot
              fill={fillOf(hearts.taps)}
              taps={hearts.taps}
              isHappy={isHappy}
            />
          </span>
        </button>
        <HeartNudge isShown={isNudging} />
        <HeartFloaters
          floaters={floaters}
          onFloaterDone={id => {
            setFloaters(current =>
              current.filter(floater => floater.id !== id),
            );
          }}
        />
      </div>
      <HeartCount total={hearts.total} />
    </div>
  );
}

function vibrate(pattern: number | number[]) {
  if ('vibrate' in navigator) navigator.vibrate(pattern);
}
