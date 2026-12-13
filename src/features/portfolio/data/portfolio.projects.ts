import { blogHref } from '@/data/blog.config';
import { featureFlags } from '@/data/feature.flags';
import { vocabularyHref } from '@/data/vocabulary.config';
import { projectMascots } from './project-mascot.config';
import type { Project } from '../types/project.types';

export const projects: Project[] = [
  {
    name: 'The perfect TS codebase',
    description:
      'What I’ve learned getting AI agents to write code that fits my codebase.',
    href: blogHref,
    mascot: projectMascots.codebase,
    isShown: true,
  },
  {
    name: 'AI Vocabulary',
    description: 'Some say its the tech stack of the future.',
    href: vocabularyHref,
    mascot: projectMascots.vocabulary,
    isShown: true,
  },
  {
    name: 'Travel agent',
    description: 'An agentic chat that researches and plans your trip.',
    href: 'https://travel-agent-lime-theta.vercel.app',
    mascot: projectMascots.travel,
    isShown: featureFlags.travelAgent,
  },
  {
    name: '@tstr/linter',
    description:
      'Docs for opinionated TypeScript lint rules for oxlint and ESLint.',
    mascot: projectMascots.linter,
    isShown: true,
  },
];
