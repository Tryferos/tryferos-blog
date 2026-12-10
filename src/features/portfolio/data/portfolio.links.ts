import { IconFileCv } from '@tabler/icons-react';

import { socialLinks } from '@/data/social.links';
import type { SocialLink } from '@/types/social-links.types';

export const portfolioLinks: SocialLink[] = [
  ...socialLinks,
  { label: 'CV', href: '/Tryfon-Mazarakis-CV.pdf', icon: IconFileCv },
];
