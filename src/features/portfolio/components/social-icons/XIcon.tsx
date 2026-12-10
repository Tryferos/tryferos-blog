import * as m from 'motion/react-m';

import { SocialIconSvg } from './SocialIconSvg.shared';
import { socialIconHover, socialIconRest } from '@/data/motion.tokens';
import type { SocialIconProps } from '../../types/social-icon.types';

type Props = SocialIconProps;

export function XIcon({ isActive }: Props) {
  return (
    <SocialIconSvg isActive={isActive}>
      <m.path
        variants={{ rest: socialIconRest, hover: socialIconHover.xStroke }}
        d="M4 4l11.733 16h4.267l-11.733 -16l-4.267 0"
      />
      <m.path
        variants={{ rest: socialIconRest, hover: socialIconHover.xSlash }}
        d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"
      />
    </SocialIconSvg>
  );
}
