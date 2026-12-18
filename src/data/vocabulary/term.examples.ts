import { showcaseExample } from '@/lib/showcase-example';
import type { TermExample } from '@/types/vocabulary.types';

const layeredShadow =
  '0 1px 2px rgb(0 0 0 / 4%), 0 2px 6px -1px rgb(0 0 0 / 5%), 0 10px 20px -8px rgb(0 0 0 / 10%)';

export const termExamples: Partial<Record<string, TermExample>> = {
  'depth-layered-shadows': {
    linkLabel: 'Before and after',
    shots: [
      {
        label: 'Before · Mixed hard shadows',
        shadows: {
          '--dashboard-edge': 'transparent',
          '--header-shadow': '0 6px 3px rgb(0 0 0 / 45%)',
          '--revenue-shadow': '6px 6px 0 rgb(0 0 0 / 90%)',
          '--users-shadow': '0 14px 8px -2px rgb(0 0 0 / 70%)',
          '--sources-shadow': '-8px 10px 5px rgb(0 0 0 / 60%)',
          '--orders-shadow': '0 0 16px 4px rgb(0 0 0 / 55%)',
        },
        description:
          'Every card has its own dark shadow, offset in a different direction. Without borders, the shadows have to draw the edges, so the page looks heavy and the light seems to come from everywhere.',
      },
      {
        label: 'After · Layered shadows and borders',
        shadows: {
          '--dashboard-edge': 'rgb(0 0 0 / 8%)',
          '--header-shadow': 'none',
          '--revenue-shadow': layeredShadow,
          '--users-shadow': layeredShadow,
          '--sources-shadow': layeredShadow,
          '--orders-shadow': layeredShadow,
        },
        description:
          'A hairline border draws each edge. One shared stack of soft shadows sits underneath every card, with one light source, so the cards lift gently and the data stays in front.',
      },
    ],
  },
  'line-art-isometric-line-art': showcaseExample('isometric-line-art', [
    { slug: 'sync', label: 'Cloud sync setup' },
    { slug: 'servers', label: 'Hosting product page' },
  ]),
  'line-art-patent-drawing': showcaseExample('patent-drawing', [
    { slug: 'earbuds', label: 'Earbud setup guide' },
    { slug: 'watch', label: 'Watch documentation' },
  ]),
  'line-art-blueprint-schematic': showcaseExample('blueprint-schematic', [
    { slug: 'floor-plan', label: 'Property listing' },
    { slug: 'docs-diagram', label: 'Sync architecture' },
  ]),
  'line-art-codex-sketch': showcaseExample('codex-sketch', [
    { slug: 'flight', label: 'Interactive history lesson' },
    { slug: 'hero', label: 'Product launch page' },
  ]),
  'line-art-monoline': showcaseExample('monoline', [
    { slug: 'notifications', label: 'Notification permission' },
    { slug: 'not-found', label: 'Missing page' },
  ]),
  'line-art-axonometric-oblique-projection': showcaseExample(
    'axonometric-projection',
    [
      { slug: 'reports', label: 'Dashboard onboarding' },
      { slug: 'maps', label: 'Map layer controls' },
    ],
  ),
  'line-art-exploded-view': showcaseExample('exploded-view', [
    { slug: 'phone', label: 'Phone repair guide' },
    { slug: 'lens', label: 'Product specifications' },
  ]),
  'line-art-cutaway-cross-section': showcaseExample('cutaway', [
    { slug: 'bottle', label: 'Product feature page' },
    { slug: 'earth', label: 'Science lesson' },
  ]),
  'line-art-wireframe': showcaseExample('wireframe', [
    { slug: 'model', label: '3D model preview' },
    { slug: 'terrain', label: 'Terrain editor' },
  ]),
  'line-art-contour-drawing': showcaseExample('contour-drawing', [
    { slug: 'profile', label: 'Profile setup' },
    { slug: 'leaf', label: 'Plant care onboarding' },
  ]),
  'line-art-stippling': showcaseExample('stippling', [
    { slug: 'sleep', label: 'Sleep tracker onboarding' },
    { slug: 'fruit', label: 'Recipe collection' },
  ]),
  'line-art-hatching-cross-hatching': showcaseExample('hatching', [
    { slug: 'coffee', label: 'Café loyalty reward' },
    { slug: 'trails', label: 'Hiking guide' },
  ]),
  'line-art-engraving-etching': showcaseExample('engraving', [
    { slug: 'bank', label: 'Bank account linking' },
    { slug: 'coin', label: 'Rewards programme' },
  ]),
  'line-art-spot-illustration': showcaseExample('spot-illustration', [
    { slug: 'verified', label: 'Email verification success' },
    { slug: 'invite', label: 'Invitation confirmation' },
  ]),
  'shape-and-colour-flat-illustration': showcaseExample('flat-illustration', [
    { slug: 'inbox-empty-state', label: 'Inbox empty state' },
    { slug: 'onboarding', label: 'Workspace setup' },
  ]),
  'shape-and-colour-duotone': showcaseExample('duotone', [
    { slug: 'customer-support', label: 'Customer support' },
    { slug: 'category-icons', label: 'Interest selection' },
  ]),
  'shape-and-colour-geometric': showcaseExample('geometric', [
    { slug: 'learning-app-onboarding', label: 'Learning app onboarding' },
    { slug: 'success', label: 'Goal completion' },
  ]),
  'shape-and-colour-isometric-flat': showcaseExample('isometric-flat', [
    { slug: 'analytics-product-hero', label: 'Analytics product hero' },
    { slug: 'feature', label: 'Collaborative editor' },
  ]),
  'shape-and-colour-corporate-memphis': showcaseExample('corporate-memphis', [
    { slug: 'team-invitation', label: 'Team invitation' },
    { slug: 'onboarding', label: 'Workspace setup' },
  ]),
  'shape-and-colour-bauhaus-swiss': showcaseExample('bauhaus-swiss', [
    { slug: 'design-conference-website', label: 'Design conference website' },
    { slug: 'category-icons', label: 'Topic navigation' },
  ]),
  'shape-and-colour-gradient-mesh': showcaseExample('gradient-mesh', [
    { slug: 'ai-assistant-landing-page', label: 'AI assistant landing page' },
    { slug: 'paywall', label: 'Subscription offer' },
  ]),
  'texture-and-print-grain-noise-texture': showcaseExample(
    'grain-noise-texture',
    [
      { slug: 'travel-editorial', label: 'Travel editorial' },
      { slug: 'playlist-artwork', label: 'Playlist artwork' },
    ],
  ),
  'texture-and-print-risograph': showcaseExample('risograph', [
    { slug: 'concert-ticketing', label: 'Concert ticketing' },
    { slug: 'independent-record-shop', label: 'Independent record shop' },
  ]),
  'texture-and-print-halftone': showcaseExample('halftone', [
    { slug: 'music-player', label: 'Music player' },
    { slug: 'comic-book-reader', label: 'Comic book reader' },
  ]),
  'texture-and-print-screen-print': showcaseExample('screen-print', [
    { slug: 'print-shop-product-page', label: 'Print shop product page' },
    { slug: 'festival-programme', label: 'Festival programme' },
  ]),
  'texture-and-print-linocut-woodcut': showcaseExample('linocut-woodcut', [
    { slug: 'outdoor-magazine', label: 'Outdoor magazine' },
    { slug: 'album-release-page', label: 'Album release page' },
  ]),
  'texture-and-print-paper-cut-collage': showcaseExample('paper-cut-collage', [
    { slug: 'story-collection', label: 'Story collection' },
    { slug: 'creative-workshop', label: 'Creative workshop' },
  ]),
  'hand-drawn-sketch-doodle': showcaseExample('sketch-doodle', [
    { slug: 'task-list-empty-state', label: 'Task list empty state' },
    { slug: 'drawing-tutorial', label: 'Drawing tutorial' },
  ]),
  'hand-drawn-ink-wash': showcaseExample('ink-wash', [
    { slug: 'meditation-session', label: 'Meditation session' },
    { slug: 'mindfulness-onboarding', label: 'Mindfulness onboarding' },
  ]),
  'hand-drawn-watercolour': showcaseExample('watercolour', [
    { slug: 'recipe-detail', label: 'Recipe detail' },
    { slug: 'digital-exhibition', label: 'Digital exhibition' },
  ]),
  'hand-drawn-field-notes-naturalist-plate': showcaseExample(
    'field-notes-naturalist-plate',
    [
      { slug: 'species-identification', label: 'Species identification' },
      { slug: 'nature-journal', label: 'Nature journal' },
    ],
  ),
  'diagram-styles-infographic': showcaseExample('infographic', [
    { slug: 'commuter-data-dashboard', label: 'Commuter data dashboard' },
    { slug: 'science-lesson', label: 'Science lesson' },
  ]),
  'diagram-styles-isotype-pictogram': showcaseExample('isotype-pictogram', [
    { slug: 'attendance-analytics', label: 'Attendance analytics' },
    { slug: 'tree-planting-report', label: 'Tree planting report' },
  ]),
  'diagram-styles-flowchart-schematic': showcaseExample('flowchart-schematic', [
    { slug: 'product-documentation', label: 'Product documentation' },
    { slug: 'support-automation', label: 'Support automation' },
  ]),
  'diagram-styles-topographic-contour-map': showcaseExample(
    'topographic-contour-map',
    [
      { slug: 'hiking-route-planner', label: 'Hiking route planner' },
      { slug: 'geography-lesson', label: 'Geography lesson' },
    ],
  ),
  'diagram-styles-constellation-star-chart': showcaseExample(
    'constellation-star-chart',
    [
      { slug: 'interactive-sky-guide', label: 'Interactive sky guide' },
      { slug: 'stargazing-challenge', label: 'Stargazing challenge' },
    ],
  ),
  '3d-looking-claymorphism': showcaseExample('claymorphism', [
    { slug: 'podium-achievement', label: 'Podium achievement' },
    { slug: 'avatar-selection', label: 'Avatar picker' },
  ]),
  '3d-looking-low-poly': showcaseExample('low-poly', [
    { slug: 'trail-discovery', label: 'Trail discovery' },
    { slug: 'custom-avatar', label: 'Avatar customisation' },
  ]),
  '3d-looking-voxel': showcaseExample('voxel', [
    { slug: 'building-game-unlock', label: 'Building game unlock' },
    { slug: 'daily-reward', label: 'Daily login gift' },
  ]),
  '3d-looking-pixel-art': showcaseExample('pixel-art', [
    { slug: 'extra-life-reward', label: 'Extra life reward' },
    { slug: 'avatar-selection', label: 'Player selection' },
  ]),
  '3d-looking-isometric-3d': showcaseExample('isometric-3d', [
    {
      slug: 'cloud-hosting-landing-page',
      label: 'Cloud hosting landing page',
    },
    { slug: 'category-icons', label: 'Category navigation' },
  ]),
  '3d-looking-toy-like-3d': showcaseExample('toy-like-3d', [
    { slug: 'companion-selection', label: 'Companion selection' },
    { slug: 'custom-avatar', label: 'Avatar editor' },
  ]),
  '3d-looking-inflated-3d': showcaseExample('inflated-3d', [
    { slug: 'review-prompt', label: 'Review prompt' },
    { slug: 'paywall', label: 'Premium upgrade' },
  ]),
  '3d-looking-cel-shading': showcaseExample('cel-shading', [
    { slug: 'game-power-up', label: 'Game power-up' },
    { slug: 'achievements', label: 'Achievement gallery' },
  ]),
};
