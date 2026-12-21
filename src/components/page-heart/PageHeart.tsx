'use client';

import { useAnimate } from 'motion/react';
import { useId, useState } from 'react';

import { heartStatuses } from '@/data/heart.statuses';
import { createBurst } from '@/lib/heart-burst';
import { fillOf } from '@/lib/heart-fill';
import { createFloater } from '@/lib/heart-floater';
import { playHeartBurst, playHeartTap } from '@/lib/heart-sound';
import { HeartBurst } from './HeartBurst';
import { HeartCount } from './HeartCount';
import { HeartFloaters } from './HeartFloaters';
import { HeartMascot } from './HeartMascot';
import { HeartNudge } from './HeartNudge';
import { useHearts } from '@/hooks/use-hearts/useHearts';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Button } from '@/components/ui/Button';
import { heartsToFill } from '@/data/article-hearts.config';
import { vibrate } from '@/lib/vibrate';
import {
  heartFillBounce,
  heartNudgeDelayMilliseconds,
  heartNudgeVisibleMilliseconds,
  heartTapBounce,
} from '@/data/motion.tokens';
import { useNudge } from '@/hooks/useNudge';
import type { Burst } from '@/types/heart-burst.types';
import type { Floater } from '@/types/heart-floater.types';
import type { Hearts } from '@/types/hearts.types';

const fillBuzz = { first: 12, pause: 40, echo: 24 };
const vibration = {
  tap: 8,
  fill: [fillBuzz.first, fillBuzz.pause, fillBuzz.echo],
};
const tiltSides = 2;

type Props = {
  slug: string;
  title: string;
  onTap: (tapCount: number) => void;
  onFill: () => void;
};

export function PageHeart({ slug, title, onTap, onFill }: Props) {
  const titleId = useId();
  const hearts = useHearts(slug);
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const isUntouched = hearts.status === heartStatuses.untouched;
  const isNudging = useNudge({
    delayMilliseconds: heartNudgeDelayMilliseconds,
    visibleMilliseconds: heartNudgeVisibleMilliseconds,
    isEnabled: isUntouched,
  });

  const isFull = hearts.status === heartStatuses.full;
  const isBursting = bursts.length > 0;
  const isHappy = isBursting || isFull || isNudging;
  const isLoaded = hearts.status !== heartStatuses.loading;
  const label = labelOf(hearts, title);

  function tap() {
    if (!hearts.canTap) return;
    const nextTaps = hearts.taps + 1;
    const isFilled = nextTaps === heartsToFill;
    hearts.tap();
    onTap(nextTaps);
    setFloaters(current => [...current, createFloater()]);
    playHeartTap(nextTaps);
    vibrate(isFilled ? vibration.fill : vibration.tap);
    if (isFilled) {
      onFill();
      playHeartBurst();
      setBursts(current => [...current, createBurst()]);
    }
    const isOddTap = nextTaps % tiltSides === 1;
    const tapBounce = isOddTap ? heartTapBounce.left : heartTapBounce.right;
    const bounce = isFilled ? heartFillBounce : tapBounce;
    void animate(scope.current, bounce.keyframes, bounce.transition);
  }

  return (
    <section aria-labelledby={titleId}>
      <Eyebrow id={titleId}>Enjoyed it?</Eyebrow>
      <Spacer size="sm" />
      <Row gap="sm" className="relative -ml-1.5 w-fit items-center">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon-round"
            onClick={tap}
            aria-label={label}
            className="relative touch-manipulation"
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
          </Button>
          <HeartFloaters
            floaters={floaters}
            onFloaterDone={id => {
              setFloaters(current =>
                current.filter(floater => floater.id !== id),
              );
            }}
          />
        </div>
        {isLoaded && <HeartCount total={hearts.total} />}
        <HeartNudge isShown={isNudging} />
      </Row>
    </section>
  );
}

function labelOf(hearts: Hearts, title: string) {
  const total = String(hearts.total);
  const isLoading = hearts.status === heartStatuses.loading;
  const isFull = hearts.status === heartStatuses.full;
  if (isLoading) return `Give ${title} a heart`;
  if (isFull) return `You loved ${title}, ${total} hearts`;
  return `Give ${title} a heart, ${total} so far`;
}
