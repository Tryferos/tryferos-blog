import * as m from 'motion/react-m';
import { useId } from 'react';

import { ProjectMascot } from '@/components/project-mascot/ProjectMascot.shared';
import { Column } from '@/components/shared/Column';
import { mascotMoods } from '@/data/project-mascot.config';
import { mascotReturn, mascotThrow } from '@/data/project-mascot.motion';
import { useProjectMascotMood } from '@/hooks/useProjectMascotMood';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from 'cn';
import { usePointerLook } from '../hooks/usePointerLook';
import type { ProjectMascot as ProjectMascotKind } from '@/types/project-mascot.types';

type Props = { kind: ProjectMascotKind; name: string };

export function PlayfulMascot({ kind, name }: Props) {
  const nameId = useId();
  const isStill = useReducedMotion();
  const { target, look } = usePointerLook<HTMLButtonElement>();
  const { mood, handlers, onLift, onDrop } = useProjectMascotMood(kind, true);
  const isInFront = mood === mascotMoods.held || mood === mascotMoods.excited;

  return (
    <Column render={<li />} gap="md" className="items-center">
      <m.button
        ref={target}
        type="button"
        aria-labelledby={nameId}
        drag
        dragSnapToOrigin
        dragMomentum={!isStill}
        dragTransition={isStill ? mascotReturn : mascotThrow}
        onDragStart={onLift}
        onDragEnd={onDrop}
        {...handlers}
        className={cn(
          'relative size-28 cursor-grab touch-none rounded-xl outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing sm:size-40',
          isInFront && 'z-10',
        )}
      >
        <ProjectMascot
          kind={kind}
          mood={mood}
          lookAt={isStill ? undefined : look}
        />
      </m.button>
      <span id={nameId} className="text-sm text-muted-foreground">
        {name}
      </span>
    </Column>
  );
}
