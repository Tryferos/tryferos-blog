import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from '@tabler/icons-react';
import type { SocialLink } from '@/types/social-links.types';

export const socialUrls = {
  github: 'https://github.com/Tryferos',
  linkedin: 'https://www.linkedin.com/in/tryfon-mazarakis/',
  x: 'https://x.com/tryferos1',
};

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: socialUrls.github, icon: IconBrandGithub },
  { label: 'LinkedIn', href: socialUrls.linkedin, icon: IconBrandLinkedin },
  { label: 'X', href: socialUrls.x, icon: IconBrandX },
];
