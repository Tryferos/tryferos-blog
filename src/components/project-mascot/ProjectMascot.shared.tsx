import { AnimatePresence, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import { cn } from 'cn';
import type { ComponentType } from 'react';

import { CodebaseTag } from './CodebaseTag';
import { LinterCheck } from './LinterCheck';
import { MascotBody } from './MascotBody.shared';
import { MascotEyes } from './MascotEyes.shared';
import { MascotSnore } from './MascotSnore';
import { SkillsArms } from './SkillsArms';
import { SkillsJuggle } from './SkillsJuggle';
import { TravelRipple } from './TravelRipple';
import { TravelShadow } from './TravelShadow';
import { VocabularyLetters } from './VocabularyLetters';
import { VocabularyRibbon } from './VocabularyRibbon';
import {
  mascotBodyClassNames,
  mascotMoods,
} from '@/data/project-mascot.config';
import { mascotViewBox } from '@/data/project-mascot.geometry';
import { bodyPoses } from '@/data/project-mascot.poses';
import { poseTarget } from '@/lib/project-mascot-motion';
import { mascotBreath, mascotMorph } from '@/data/project-mascot.motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type {
  MascotMood,
  MascotPartsByKind,
  Point,
  ProjectMascot as ProjectMascotKind,
} from '@/types/project-mascot.types';

const groundParts: MascotPartsByKind = { travel: TravelShadow };
const backParts: MascotPartsByKind = {
  vocabulary: VocabularyRibbon,
  skills: SkillsArms,
};
const excitedEmotes: Record<ProjectMascotKind, ComponentType> = {
  codebase: CodebaseTag,
  vocabulary: VocabularyLetters,
  skills: SkillsJuggle,
  travel: TravelRipple,
  linter: LinterCheck,
};

const standingOrigin = 'origin-bottom! transform-view!';
const breathless = { scaleX: 1, scaleY: 1 };

type Props = { kind: ProjectMascotKind; mood: MascotMood; lookAt?: Point };

export function ProjectMascot({ kind, mood, lookAt }: Props) {
  const isStill = useReducedMotion();
  const isExcited = mood === mascotMoods.excited;
  const isSleeping = mood === mascotMoods.sleeping;
  const isBreathing = isSleeping && !isStill;
  const GroundPart = groundParts[kind];
  const BackPart = backParts[kind];
  const ExcitedEmote = excitedEmotes[kind];

  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox={mascotViewBox}
        aria-hidden
        className={cn('size-full overflow-visible', mascotBodyClassNames[kind])}
      >
        {GroundPart && <GroundPart mood={mood} />}
        <m.g
          initial={false}
          animate={poseTarget(bodyPoses[kind][mood], isStill)}
          className={standingOrigin}
        >
          <m.g
            animate={isBreathing ? mascotBreath.keyframes : breathless}
            transition={isBreathing ? mascotBreath.transition : mascotMorph}
            className={standingOrigin}
          >
            {BackPart && <BackPart mood={mood} />}
            <MascotBody kind={kind} mood={mood} />
            <MascotEyes kind={kind} mood={mood} lookAt={lookAt} />
          </m.g>
        </m.g>
        <AnimatePresence>
          {isExcited && <ExcitedEmote key="excited" />}
          {isSleeping && <MascotSnore key="snore" />}
        </AnimatePresence>
      </svg>
    </MotionConfig>
  );
}
