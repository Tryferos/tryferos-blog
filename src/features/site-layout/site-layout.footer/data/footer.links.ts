import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from '@tabler/icons-react';
import type { SocialLink } from '../types/footer-links.types';

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Tryferos',
    icon: IconBrandGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tryfon-mazarakis/',
    icon: IconBrandLinkedin,
  },
  { label: 'X', href: 'https://x.com/tryferos1', icon: IconBrandX },
];
