import {
  IconAccessible,
  IconBox,
  IconBulb,
  IconCompass,
  IconDevices,
  IconDiamond,
  IconLayoutGrid,
  IconLetterCase,
  IconPalette,
  IconSparkles,
  IconStack2,
  IconTypography,
} from '@tabler/icons-react';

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
import type {
  TermGroup,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

const designTermGroups: TermGroup[] = [
  {
    slug: 'layout',
    title: 'Layout and spacing',
    description: 'Where things sit and how much room they get.',
    Icon: IconLayoutGrid,
    terms: layoutTerms,
  },
  {
    slug: 'typography',
    title: 'Typography',
    description: 'How text is set, sized and spaced.',
    Icon: IconTypography,
    terms: typographyTerms,
  },
  {
    slug: 'colour',
    title: 'Colour',
    description: 'Picking, naming and limiting colour.',
    Icon: IconPalette,
    terms: colourTerms,
  },
  {
    slug: 'depth',
    title: 'Depth and surface',
    description: 'How surfaces stack, separate and catch light.',
    Icon: IconStack2,
    terms: depthTerms,
  },
  {
    slug: 'components',
    title: 'Components and states',
    description: 'The building blocks and every state they can be in.',
    Icon: IconBox,
    terms: componentTerms,
  },
  {
    slug: 'motion',
    title: 'Interaction and motion',
    description: 'How things move and respond.',
    Icon: IconSparkles,
    terms: motionTerms,
  },
  {
    slug: 'ux-principles',
    title: 'UX principles',
    description: 'The laws and habits behind good decisions.',
    Icon: IconBulb,
    terms: uxPrincipleTerms,
  },
  {
    slug: 'navigation',
    title: 'Navigation and structure',
    description: 'How people find their way around.',
    Icon: IconCompass,
    terms: navigationTerms,
  },
  {
    slug: 'copy',
    title: 'Copy',
    description: 'The words on the interface.',
    Icon: IconLetterCase,
    terms: copyTerms,
  },
  {
    slug: 'responsive',
    title: 'Responsive',
    description: 'Adapting to every screen and input.',
    Icon: IconDevices,
    terms: responsiveTerms,
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    description: 'Making it work for everyone.',
    Icon: IconAccessible,
    terms: accessibilityTerms,
  },
  {
    slug: 'polish',
    title: 'Polish and quality',
    description: 'The last 10% that makes it feel finished.',
    Icon: IconDiamond,
    terms: polishTerms,
  },
];

export const sectionTermGroups = {
  design: designTermGroups,
} satisfies Record<VocabularySectionSlug, TermGroup[]>;
