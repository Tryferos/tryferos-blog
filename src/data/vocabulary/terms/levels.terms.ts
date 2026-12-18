import type { Term } from '@/types/vocabulary.types';

export const levelsTerms: Term[] = [
  {
    name: 'Greybox / blockout',
    meaning:
      'Build a playable level from simple shapes. Test travel times, jumps and visibility before making finished art.',
  },
  {
    name: 'Sightlines',
    meaning:
      'An unobstructed view from one point to another. Let players see the exit from spawn before finding a route to it.',
  },
  {
    name: 'Chokepoints and cover',
    meaning:
      'A narrow passage concentrates movement. Place cover where players can pause and choose when to cross.',
  },
  {
    name: 'Gating / locks and keys',
    meaning:
      'Block a route until players meet a requirement. Place the key, ability or clue on the accessible side of the gate.',
  },
  {
    name: 'Shortcuts / optional routes',
    meaning:
      'Open a faster return path after a challenge or offer a detour for a reward.',
  },
  {
    name: 'Arena and encounter design',
    meaning:
      'Arrange threats, cover, escape routes and enemy roles to create a particular decision during combat.',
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
      'How players work out where they are and where to go using landmarks, signs, maps and sightlines.',
  },
  {
    id: 'interface-information-scent',
    related: { section: 'design', id: 'ux-principles-information-scent' },
    name: 'Information scent',
    meaning:
      'A symbol above a door or the sound of water suggests what lies ahead before a player commits to a route.',
  },
  {
    id: 'fun-points-of-interest-density',
    name: 'Point of interest density',
    meaning:
      'How often players encounter something worth exploring. Check traversal time between discoveries as well as distance.',
  },
  {
    id: 'fun-weenies-landmarks-navigation-magnets',
    name: 'Navigation landmarks / weenies',
    meaning:
      'A distinctive tower, light or sound draws attention and helps players orient themselves from different routes.',
  },
  {
    id: 'fun-golden-path',
    name: 'Golden path / critical path',
    meaning:
      'The intended main route connects the required beats. Watch playtests to see where people actually go.',
  },
  {
    id: 'fun-breadcrumbing',
    name: 'Breadcrumbing',
    meaning:
      'A trail of local clues, such as coins around a corner, guides the next few steps towards a distant goal.',
  },
  {
    id: 'fun-environmental-storytelling',
    name: 'Environmental storytelling',
    meaning:
      'Tell a story through objects and spaces, like an abandoned camp with a broken gate and tracks leading away.',
  },
];
