import { blogHref } from '@/data/blog.config';
import type { Project } from '../types/project.types';

export const projects: Project[] = [
  {
    name: 'The perfect TS codebase',
    description:
      'What I’ve learned getting AI agents to write code that fits my codebase.',
    href: blogHref,
  },
  {
    name: 'Travel agent',
    description: 'An agentic chat that researches and plans your trip.',
    href: 'https://travel-agent-lime-theta.vercel.app',
  },
  {
    name: 'AI Vocabulary',
    description: 'The tech stack of the future.',
  },
  {
    name: '@tstr/linter',
    description:
      'Docs for opinionated TypeScript lint rules for oxlint and ESLint.',
  },
];
