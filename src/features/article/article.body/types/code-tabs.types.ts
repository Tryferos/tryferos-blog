import type { codeTabLogos } from '../data/code-tab.logos';
import type { ReactNode } from 'react';

export type LogoName = keyof typeof codeTabLogos;

export type TabProps = { label: string; logo: LogoName; children: ReactNode };

export type ElementProps = { label?: unknown; logo?: unknown };
