import * as m from 'motion/react-m';

import { SocialIconSvg } from './SocialIconSvg.shared';
import {
  socialIconHover,
  socialIconOrigin,
  socialIconRest,
} from '@/data/motion.tokens';
import type { SocialIconProps } from '../../types/social-icon.types';

type Props = SocialIconProps;

export function LinkedinIcon({ isActive }: Props) {
  return (
    <SocialIconSvg isActive={isActive}>
      <m.path
        variants={{ rest: socialIconRest, hover: socialIconHover.linkedinStem }}
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
      />
      <m.rect
        variants={{
          rest: { ...socialIconRest, ...socialIconOrigin.bottom },
          hover: { ...socialIconHover.linkedinBar, ...socialIconOrigin.bottom },
        }}
        width="4"
        height="12"
        x="2"
        y="9"
      />
      <m.circle
        variants={{ rest: socialIconRest, hover: socialIconHover.linkedinDot }}
        cx="4"
        cy="4"
        r="2"
      />
    </SocialIconSvg>
  );
}
