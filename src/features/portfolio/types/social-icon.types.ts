import type { ComponentType } from 'react';

export type SocialIconProps = { isActive: boolean };

export type PortfolioLink = {
  label: string;
  href: string;
  icon: ComponentType<SocialIconProps>;
};
