import type { Term } from '@/types/vocabulary.types';

export const levelsTerms: Term[] = [
  {
    name: 'Greybox / blockout',
    meaning: 'Build a playable level from simple shapes.',
  },
  {
    name: 'Sightlines',
    meaning: 'An unobstructed view from one point to another.',
  },
  {
    name: 'Chokepoints and cover',
    meaning:
      'Narrow routes funnel players together. Cover protects them from attacks.',
  },
  {
    name: 'Gating / locks and keys',
    meaning: 'Block a route until players find a key or learn a skill.',
  },
  {
    name: 'Shortcuts / optional routes',
    meaning:
      'Open a faster return path after a challenge or offer a detour for a reward.',
  },
  {
    name: 'Arena and encounter design',
    meaning: 'Arrange enemies, cover and exits to shape combat decisions.',
  },
  {
    name: 'Safe room / spawn safety',
    meaning:
      'Give players space to recover, learn or return to play without immediate damage.',
  },
  {
    id: 'interface-wayfinding',
    related: { section: 'design', id: 'navigation-wayfinding' },
    name: 'Wayfinding',
    meaning:
      'Use landmarks, signs and sightlines to help players find their way.',
  },
  {
    id: 'interface-information-scent',
    related: { section: 'design', id: 'ux-principles-information-scent' },
    name: 'Information scent',
    meaning:
      'A clue at a turn hints at what lies ahead, like the sound of water.',
  },
  {
    id: 'fun-points-of-interest-density',
    name: 'Point of interest density',
    meaning: 'How often players encounter something worth exploring.',
  },
  {
    id: 'fun-weenies-landmarks-navigation-magnets',
    name: 'Navigation landmarks / weenies',
    meaning:
      'A distinct tower, light or sound helps players get their bearings.',
  },
  {
    id: 'fun-golden-path',
    name: 'Golden path / critical path',
    meaning: 'The main route connects the steps needed to finish a level.',
  },
  {
    id: 'fun-breadcrumbing',
    name: 'Breadcrumbing',
    meaning:
      'Guide players with a trail of clues, like coins leading around a corner.',
  },
  {
    id: 'fun-environmental-storytelling',
    name: 'Environmental storytelling',
    meaning:
      'Let the scene tell the story, like tracks leading away from a broken gate.',
  },
];
