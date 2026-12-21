import type { ProjectMascot } from '@/types/project-mascot.types';

export type Project = {
  name: string;
  description: string;
  href?: string;
  preview?: boolean;
  isShown: boolean;
  mascot: ProjectMascot;
};
