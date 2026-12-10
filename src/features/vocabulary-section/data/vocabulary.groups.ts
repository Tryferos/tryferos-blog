import { layoutTerms } from './terms/layout.terms';
import { typographyTerms } from './terms/typography.terms';
import { colourTerms } from './terms/colour.terms';
import { depthTerms } from './terms/depth.terms';
import { componentTerms } from './terms/components.terms';
import { motionTerms } from './terms/motion.terms';
import { uxPrincipleTerms } from './terms/ux-principles.terms';
import { navigationTerms } from './terms/navigation.terms';
import { copyTerms } from './terms/copy.terms';
import { responsiveTerms } from './terms/responsive.terms';
import { accessibilityTerms } from './terms/accessibility.terms';
import { polishTerms } from './terms/polish.terms';
import type { VocabularySectionSlug } from '@/types/vocabulary.types';
import type { TermGroup } from '../types/vocabulary.types';

const designTermGroups: TermGroup[] = [
  {
    slug: 'layout',
    title: 'Layout and spacing',
    description: 'Where things sit and how much room they get.',
    terms: layoutTerms,
  },
  {
    slug: 'typography',
    title: 'Typography',
    description: 'How text is set, sized and spaced.',
    terms: typographyTerms,
  },
  {
    slug: 'colour',
    title: 'Colour',
    description: 'Picking, naming and limiting colour.',
    terms: colourTerms,
  },
  {
    slug: 'depth',
    title: 'Depth and surface',
    description: 'How surfaces stack, separate and catch light.',
    terms: depthTerms,
  },
  {
    slug: 'components',
    title: 'Components and states',
    description: 'The building blocks and every state they can be in.',
    terms: componentTerms,
  },
  {
    slug: 'motion',
    title: 'Interaction and motion',
    description: 'How things move and respond.',
    terms: motionTerms,
  },
  {
    slug: 'ux-principles',
    title: 'UX principles',
    description: 'The laws and habits behind good decisions.',
    terms: uxPrincipleTerms,
  },
  {
    slug: 'navigation',
    title: 'Navigation and structure',
    description: 'How people find their way around.',
    terms: navigationTerms,
  },
  {
    slug: 'copy',
    title: 'Copy',
    description: 'The words on the interface.',
    terms: copyTerms,
  },
  {
    slug: 'responsive',
    title: 'Responsive',
    description: 'Adapting to every screen and input.',
    terms: responsiveTerms,
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    description: 'Making it work for everyone.',
    terms: accessibilityTerms,
  },
  {
    slug: 'polish',
    title: 'Polish and quality',
    description: 'The last 10% that makes it feel finished.',
    terms: polishTerms,
  },
];

export const sectionTermGroups = {
  design: designTermGroups,
} satisfies Record<VocabularySectionSlug, TermGroup[]>;
