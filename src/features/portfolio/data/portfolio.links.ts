import { socialUrls } from '@/data/social.links';
import { CvIcon } from '../components/social-icons/CvIcon';
import { GithubIcon } from '../components/social-icons/GithubIcon';
import { LinkedinIcon } from '../components/social-icons/LinkedinIcon';
import { XIcon } from '../components/social-icons/XIcon';
import type { PortfolioLink } from '../types/social-icon.types';

export const portfolioLinks: PortfolioLink[] = [
  { label: 'GitHub', href: socialUrls.github, icon: GithubIcon },
  { label: 'LinkedIn', href: socialUrls.linkedin, icon: LinkedinIcon },
  { label: 'X', href: socialUrls.x, icon: XIcon },
  { label: 'CV', href: '/Tryfon-Mazarakis-CV.pdf', icon: CvIcon },
];
