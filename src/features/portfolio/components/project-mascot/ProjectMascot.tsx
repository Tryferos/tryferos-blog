import { MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import { useId } from 'react';
import type { ComponentType } from 'react';

import { CodebaseCaret } from './CodebaseCaret';
import { CodebaseCheck } from './CodebaseCheck';
import { CodebaseFold } from './CodebaseFold';
import { LinterRuler } from './LinterRuler';
import { LinterShield } from './LinterShield';
import { MascotEyes } from './MascotEyes';
import { TravelPin } from './TravelPin';
import { TravelPlane } from './TravelPlane';
import { VocabularyBubble } from './VocabularyBubble';
import { VocabularyTail } from './VocabularyTail';
import {
  mascotBodyClassNames,
  mascotMoods,
  projectMascots,
} from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type {
  MascotMood,
  MascotPartProps,
  ProjectMascot as ProjectMascotKind,
} from '../../types/project-mascot.types';

const backTraits: Partial<
  Record<ProjectMascotKind, ComponentType<MascotPartProps>>
> = {
  vocabulary: VocabularyTail,
  linter: LinterRuler,
};

const frontTraits: Partial<
  Record<ProjectMascotKind, ComponentType<MascotPartProps>>
> = {
  codebase: CodebaseFold,
  travel: TravelPin,
};

const interestedEmotes: Partial<Record<ProjectMascotKind, ComponentType>> = {
  codebase: CodebaseCaret,
};

const excitedEmotes: Record<ProjectMascotKind, ComponentType> = {
  codebase: CodebaseCheck,
  vocabulary: VocabularyBubble,
  travel: TravelPlane,
  linter: LinterShield,
};

type Props = { kind: ProjectMascotKind; mood: MascotMood; presses: number };

export function ProjectMascot({ kind, mood, presses }: Props) {
  const clipId = `${useId().replaceAll(/[^\w-]/g, '')}-head`;
  const isExcited = mood === mascotMoods.excited;
  const isInterested = mood === mascotMoods.interested;
  const isFolded = kind === projectMascots.codebase;
  const isSquinting = kind === projectMascots.linter;
  const hasBeenPressed = presses > 0;
  const head = isFolded ? mascotGeometry.foldedHead : mascotGeometry.head;
  const BackTrait = backTraits[kind];
  const FrontTrait = frontTraits[kind];
  const InterestedEmote = interestedEmotes[kind];
  const ExcitedEmote = excitedEmotes[kind];

  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox={mascotGeometry.viewBox}
        aria-hidden
        className="size-full overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={head} />
          </clipPath>
        </defs>
        <m.g
          key={presses}
          initial={hasBeenPressed ? mascotPoses.pressSquash : false}
          animate={{ scaleX: 1, scaleY: 1 }}
          transition={mascotMotion.spring}
          className="origin-bottom transform-fill"
        >
          {BackTrait && <BackTrait mood={mood} />}
          <path d={head} className={mascotBodyClassNames[kind]} />
          <g clipPath={`url(#${clipId})`}>
            <MascotEyes
              mood={mood}
              blinkDelay={
                mascotPoses.blinkOrder[kind] * mascotMotion.blinkStaggerSeconds
              }
              isSquinting={isSquinting}
            />
            <rect
              y={mascotGeometry.shadeY}
              width="40"
              height="40"
              className="fill-mascot-ink/10"
            />
          </g>
          <path
            d={mascotGeometry.shine}
            fill="none"
            strokeWidth={mascotGeometry.strokeWidth}
            strokeLinecap="round"
            className="stroke-white/45"
          />
          {FrontTrait && <FrontTrait mood={mood} />}
        </m.g>
        {isInterested && InterestedEmote && <InterestedEmote />}
        {isExcited && <ExcitedEmote key={'excited' + String(presses)} />}
      </svg>
    </MotionConfig>
  );
}
