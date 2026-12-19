import { blueprintImages, blueprintShareImages } from '@/data/blueprint.images';
import explicitDataFlowIllustration from '@/content/illustrations/explicit-data-flow.webp';
import smallFilesIllustration from '@/content/illustrations/small-files.webp';
import typesAsDocumentationIllustration from '@/content/illustrations/types-as-documentation.webp';
import { articleStatuses } from '@/data/article.statuses';
import type { Topic } from '@/types/content.types';

const upcoming = articleStatuses.upcoming;

export const understandBetter: Topic = {
  slug: 'understand-better',
  title: 'Understand better',
  articles: [
    {
      status: upcoming,
      slug: 'types-as-documentation',
      title: 'Use types as documentation',
      description:
        'Explicit schemas and satisfies state intent, and unlike comments they are verified.',
      illustration: {
        src: typesAsDocumentationIllustration,
        alt: 'A gauge’s shaped opening shows the required profile and checks the part’s fit.',
      },
    },
    {
      status: articleStatuses.published,
      slug: 'name-conditions',
      title: 'Name conditions and numbers',
      description:
        'Use named conditions, status values and thresholds to make rules readable where they run.',
      illustration: {
        src: blueprintImages.nameConditions,
        shareSrc: blueprintShareImages.nameConditions,
        alt: 'A dial points to the start of a rose band marked MAX_TEMP.',
      },
      publishedAt: '2026-11-28',
      prompts: {
        linter: `Set up the named-values preset from @tstr/linter in this codebase. It flags numbers other than 0, 1 and -1, and strings compared with ===.

1. Check which linter and package manager this project uses. Keep the current linter. If there is none, use oxlint.
2. Install @tstr/linter and the linter as dev dependencies. On ESLint, also install typescript-eslint.
3. Read node_modules/@tstr/linter/README.md, then extend the linter config with the named-values preset and keep the existing rules.
4. Run the linter and fix every finding. Name conditions and compared values, give numbers names that say what they control and include the unit where it matters, reuse the existing source for shared values, and preserve behavior.`,
        agentsMd: `Add these rules to AGENTS.md:

- Name conditions and compared strings: \`const isJumping = player.state === playerStates.jumping\`, not \`player.state === 'jumping'\` inline.
- Name every number other than 0, 1 and -1: \`const maxHealth = 100\`, not a bare \`100\`.

Then apply them to the codebase. Give numbers names that say what they control and include the unit where it matters, reuse the existing source for shared values, and preserve behavior.`,
      },
      manualInstallSectionId: 'lint-it-',
      load: () => import('@/content/articles/name-conditions.mdx'),
    },
    {
      status: upcoming,
      slug: 'small-files',
      title: 'Keep files small and single-purpose',
      description:
        'A file you can read whole is a file you can trust you understand.',
      illustration: {
        src: smallFilesIllustration,
        alt: 'An entire pocket-sized proof fits beneath one loupe.',
      },
    },
    {
      status: upcoming,
      slug: 'explicit-data-flow',
      title: 'Keep data flow explicit',
      description:
        'Arguments in and return values out beat ambient state and mutation at a distance.',
      illustration: {
        src: explicitDataFlowIllustration,
        alt: 'A hand-cranked pasta machine takes in a sheet and sends ribbons out the other side.',
      },
    },
    {
      status: articleStatuses.published,
      slug: 'comments',
      title: "Comments are for what the code can't say",
      description:
        'Stop using comments as a justification for bad naming conventions',
      illustration: {
        src: blueprintImages.comments,
        shareSrc: blueprintShareImages.comments,
        alt: 'A comment in the margin adds context to one line of code.',
      },
      publishedAt: '2026-11-14',
      prompts: {
        agentsMd:
          'Add this rule to AGENTS.md: "No comments unless necessary. Make the code clearer instead." Then apply it to the codebase: remove every comment that doesn\'t carry a reason the code can\'t express, like a workaround or a platform quirk, and make the code clearer where a comment was explaining it.',
      },
      load: () => import('@/content/articles/comments.mdx'),
    },
  ],
};
