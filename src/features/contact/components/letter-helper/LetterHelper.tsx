import { domAnimation, LazyMotion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

import { MascotBody } from '@/components/project-mascot/MascotBody.shared';
import { MascotEyes } from '@/components/project-mascot/MascotEyes.shared';
import { letterFlight } from '@/data/letter.motion';
import { projectMascots } from '@/data/project-mascot.config';
import { mascotViewBox } from '@/data/project-mascot.geometry';
import type { HelperGlance } from '../../types/letter-helper.types';
import { FoldingSheet } from './FoldingSheet';
import { HelperArm } from './HelperArm';
import { HelperLegs } from './HelperLegs';
import { PaperPlane } from './PaperPlane';

type Props = { glance: HelperGlance; children: ReactNode };

export function LetterHelper({ glance, children }: Props) {
  const paperStyle: CSSProperties & Record<'--perspective', string> = {
    '--perspective': `${String(letterFlight.perspective)}px`,
  };

  return (
    <>
      <div aria-hidden data-part="stage" className="letter-stage">
        <svg
          data-part="helper"
          viewBox={mascotViewBox}
          className="letter-helper"
        >
          <LazyMotion features={domAnimation}>
            <HelperLegs />
            <g className="text-mascot-skills">
              <MascotBody kind={projectMascots.skills} mood={glance.mood} />
            </g>
            <MascotEyes kind={projectMascots.skills} {...glance} />
          </LazyMotion>
        </svg>
      </div>
      {children}
      <div aria-hidden data-part="stage" className="letter-stage">
        <div className="letter-sheet" style={paperStyle}>
          <FoldingSheet />
          <PaperPlane />
        </div>
        <svg
          data-part="helper"
          viewBox={mascotViewBox}
          className="letter-helper"
        >
          <g data-part="arms" className="letter-helper-arms">
            <HelperArm part="arm-left" />
            <HelperArm part="arm-right" />
          </g>
        </svg>
      </div>
    </>
  );
}
