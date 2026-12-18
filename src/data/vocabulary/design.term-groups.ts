import {
  IconBrush,
  IconLayoutDashboard,
  IconLayoutGrid,
  IconTypography,
  IconPalette,
  IconStack2,
  IconPhoto,
  IconBox,
  IconForms,
  IconSparkles,
  IconBulb,
  IconCompass,
  IconLetterCase,
  IconDevices,
  IconAccessible,
  IconDiamond,
  IconBrain,
  IconClipboardCheck,
} from '@tabler/icons-react';

import { uiStylesTerms } from './terms/ui-styles.terms';
import { pageStructureTerms } from './terms/page-structure.terms';
import { layoutTerms } from './terms/layout.terms';
import { typographyTerms } from './terms/typography.terms';
import { colourTerms } from './terms/colour.terms';
import { depthTerms } from './terms/depth.terms';
import { imagesTerms } from './terms/images.terms';
import { componentTerms } from './terms/components.terms';
import { controlsTerms } from './terms/controls.terms';
import { motionTerms } from './terms/motion.terms';
import { uxPrincipleTerms } from './terms/ux-principles.terms';
import { navigationTerms } from './terms/navigation.terms';
import { copyTerms } from './terms/copy.terms';
import { responsiveTerms } from './terms/responsive.terms';
import { accessibilityTerms } from './terms/accessibility.terms';
import { polishTerms } from './terms/polish.terms';
import { principlesTerms } from './terms/principles.terms';
import { reviewTerms } from './terms/review.terms';
import type { TermGroup } from '@/types/vocabulary.types';

export const designTermGroups: TermGroup[] = [
  {
    slug: 'ui-styles',
    title: 'UI styles',
    description: 'Ways to give the same interface a different look.',
    Icon: IconBrush,
    terms: uiStylesTerms,
  },
  {
    slug: 'page-structure',
    title: 'Page structure',
    description: 'The sections and frames that make up a page.',
    Icon: IconLayoutDashboard,
    terms: pageStructureTerms,
  },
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
    slug: 'images',
    title: 'Images and cropping',
    description: 'What fits inside a frame and what stays in view.',
    Icon: IconPhoto,
    terms: imagesTerms,
  },
  {
    slug: 'components',
    title: 'Components and states',
    description: 'Reusable parts and how they respond to change.',
    Icon: IconBox,
    terms: componentTerms,
  },
  {
    slug: 'controls',
    title: 'Forms and controls',
    description:
      'Choosing values, entering information and correcting mistakes.',
    Icon: IconForms,
    terms: controlsTerms,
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
    description: 'How people recognise patterns, choose and recover.',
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
  {
    slug: 'principles',
    title: 'Design psychology',
    description: 'Background reading on effort, perception and memory.',
    Icon: IconBrain,
    terms: principlesTerms,
  },
  {
    slug: 'review',
    title: 'Review and publishing',
    description:
      'How to check a design, measure it and prepare it for sharing.',
    Icon: IconClipboardCheck,
    terms: reviewTerms,
  },
];
