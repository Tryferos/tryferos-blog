import type { ProjectMascot } from './project-mascot.types';

export type Project = {
  name: string;
  description: string;
  href?: string;
  isShown: boolean;
  mascot: ProjectMascot;
};
