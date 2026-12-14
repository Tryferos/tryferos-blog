import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function SkillsPuzzleTab({ mood }: Props) {
  const isInterested = mood === mascotMoods.interested;

  return (
    <m.path
      d={mascotGeometry.puzzleTab}
      initial={false}
      animate={{ y: isInterested ? mascotMotion.puzzleLift : 0 }}
      transition={mascotMotion.spring}
      className="fill-mascot-skills"
    />
  );
}
