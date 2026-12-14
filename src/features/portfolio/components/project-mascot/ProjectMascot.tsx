import { MotionConfig, useAnimate, useReducedMotion } from 'motion/react';
import { useEffect, useId } from 'react';
import type { ComponentType } from 'react';

import { CodebaseCheck } from './CodebaseCheck';
import { CodebaseKnob } from './CodebaseKnob';
import { LinterRuler } from './LinterRuler';
import { LinterShield } from './LinterShield';
import { MascotEyes } from './MascotEyes';
import { SkillsPlus } from './SkillsPlus';
import { SkillsPuzzleTab } from './SkillsPuzzleTab';
import { TravelHandle } from './TravelHandle';
import { TravelPlane } from './TravelPlane';
import { VocabularyBubble } from './VocabularyBubble';
import { VocabularyTail } from './VocabularyTail';
import {
  mascotBodyClassNames,
  mascotMoods,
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

const traits: Record<ProjectMascotKind, ComponentType<MascotPartProps>> = {
  codebase: CodebaseKnob,
  vocabulary: VocabularyTail,
  travel: TravelHandle,
  linter: LinterRuler,
  skills: SkillsPuzzleTab,
};

const excitedEmotes: Record<ProjectMascotKind, ComponentType> = {
  codebase: CodebaseCheck,
  vocabulary: VocabularyBubble,
  travel: TravelPlane,
  linter: LinterShield,
  skills: SkillsPlus,
};

type Props = { kind: ProjectMascotKind; mood: MascotMood; presses: number };

export function ProjectMascot({ kind, mood, presses }: Props) {
  const clipId = `${useId().replaceAll(/[^\w-]/g, '')}-head`;
  const [body, animate] = useAnimate<SVGGElement>();
  const isReducedMotion = useReducedMotion() ?? false;
  const isExcited = mood === mascotMoods.excited;
  const Trait = traits[kind];
  const ExcitedEmote = excitedEmotes[kind];

  useEffect(() => {
    const isInitialRender = presses === 0;
    if (isInitialRender || isReducedMotion) return;
    void animate(body.current, mascotPoses.squash, mascotMotion.spring);
  }, [presses, isReducedMotion, animate, body]);

  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox={mascotGeometry.viewBox}
        aria-hidden
        className="size-full overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={mascotGeometry.head} />
          </clipPath>
        </defs>
        <g ref={body} className="origin-bottom transform-fill">
          <Trait mood={mood} />
          <path
            d={mascotGeometry.head}
            className={mascotBodyClassNames[kind]}
          />
          <g clipPath={`url(#${clipId})`}>
            <MascotEyes
              kind={kind}
              mood={mood}
              blinkDelay={
                mascotPoses.blinkOrder[kind] * mascotMotion.blinkStaggerSeconds
              }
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
        </g>
        {isExcited && <ExcitedEmote key={'excited' + String(presses)} />}
      </svg>
    </MotionConfig>
  );
}
