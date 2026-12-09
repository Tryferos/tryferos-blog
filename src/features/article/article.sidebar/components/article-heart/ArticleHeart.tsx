'use client';

import { useAnimate } from 'motion/react';
import { useState } from 'react';

import { createBurst } from '../../lib/article-heart/heart-burst';
import { fillOf } from '../../lib/article-heart/heart-fill';
import { createFloater } from '../../lib/article-heart/heart-floater';
import {
  playHeartBurst,
  playHeartTap,
} from '../../lib/article-heart/heart-sound';
import { HeartBurst } from './HeartBurst';
import { HeartCount } from './HeartCount';
import { HeartFloaters } from './HeartFloaters';
import { HeartMascot } from './HeartMascot';
import { HeartNudge } from './HeartNudge';
import { useArticleHearts } from '../../hooks/use-article-hearts/useArticleHearts';
import { useHeartNudge } from '../../hooks/useHeartNudge';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { heartsToFill } from '@/data/article-hearts.config';
import { heartFillBounce, heartTapBounce } from '@/data/motion.tokens';
import type { Burst } from '../../types/heart-burst.types';
import type { Floater } from '../../types/heart-floater.types';
import type { ArticleHearts } from '../../types/use-article-hearts.types';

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
  const isNudging = useHeartNudge(hearts.isUntouched);

  const { isFull } = hearts;
  const isHappy = bursts.length > 0 || isFull || isNudging;
  const label = labelOf(hearts, articleTitle);

  function tap() {
    const canTap = hearts.isLoaded && !isFull;
    if (!canTap) return;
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
    const tapBounce = isOddTap ? heartTapBounce.left : heartTapBounce.right;
    const bounce = isFilled ? heartFillBounce : tapBounce;
    void animate(scope.current, bounce.keyframes, bounce.transition);
  }

  return (
    <section aria-labelledby="article-heart-title">
      <Eyebrow id="article-heart-title" className="mb-2">
        Enjoyed it?
      </Eyebrow>
      <Row gap="sm" className="relative -ml-1.5 w-fit items-center">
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
          <HeartFloaters
            floaters={floaters}
            onFloaterDone={id => {
              setFloaters(current =>
                current.filter(floater => floater.id !== id),
              );
            }}
          />
        </div>
        {hearts.isLoaded && <HeartCount total={hearts.total} />}
        <HeartNudge isShown={isNudging} />
      </Row>
    </section>
  );
}

function labelOf(hearts: ArticleHearts, articleTitle: string) {
  if (!hearts.isLoaded) return `Give ${articleTitle} a heart`;
  const total = String(hearts.total);
  if (hearts.isFull) return `You loved ${articleTitle}, ${total} hearts`;
  return `Give ${articleTitle} a heart, ${total} so far`;
}

function vibrate(pattern: number | number[]) {
  if ('vibrate' in navigator) navigator.vibrate(pattern);
}
