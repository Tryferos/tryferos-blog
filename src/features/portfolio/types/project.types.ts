import type { ProjectMascot } from './project-mascot.types';

export type Project = {
  name: string;
  description: string;
  href?: string;
  preview?: boolean;
  isShown: boolean;
  mascot: ProjectMascot;
};
