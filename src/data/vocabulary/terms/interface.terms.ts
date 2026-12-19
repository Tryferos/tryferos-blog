import type { Term } from '@/types/vocabulary.types';

export const interfaceTerms: Term[] = [
  {
    name: 'Heads-up display (HUD)',
    meaning: 'Information over the action, like health, score or ammo.',
  },
  {
    name: 'Health and stamina bars',
    meaning:
      'Health shows how much damage you can take. Stamina shows how much effort remains.',
  },
  {
    name: 'Damage numbers',
    meaning: 'Brief values near a hit show damage dealt.',
  },
  {
    name: 'Pause menu',
    meaning: 'Offer resume, settings and exit.',
  },
  {
    name: 'Inventory grid and hotbar',
    meaning:
      'Arrange possessions in slots. Put frequently used items on a short strip with direct bindings.',
  },
  {
    name: 'Radial menu',
    meaning: 'Arrange actions around a centre point.',
  },
  {
    name: 'Reticle / crosshair',
    meaning:
      'An aiming mark that can widen with weapon spread or react to a target.',
  },
  {
    name: 'Objective tracker',
    meaning: 'Show the active task and its progress.',
  },
  {
    id: 'fun-diegetic-ui',
    name: 'Diegetic, non-diegetic, spatial and meta UI',
    meaning:
      'Show damage on a suit, a HUD bar, a floating marker or a red screen edge.',
  },
  {
    id: 'interface-minimap-compass',
    name: 'Minimap vs compass',
    meaning: 'A minimap shows nearby places. A compass shows direction.',
  },
  {
    id: 'interface-waypoints-markers',
    name: 'Waypoints and markers',
    meaning: 'A waypoint sets a destination. A marker shows where it is.',
  },
  {
    name: 'Contextual prompts',
    meaning: 'Show a prompt when an action is available.',
  },
  {
    id: 'interface-focus-states-controller-navigation',
    related: { section: 'design', id: 'components-focus-rings' },
    name: 'Focus and controller navigation',
    meaning:
      'Move a visible focus indicator between controls with a stick or D-pad.',
  },
  {
    id: 'interface-safe-area-overscan',
    name: 'Safe area vs overscan',
    meaning:
      'Keep key controls inside the area left visible by TV cropping or phone cutouts.',
  },
  {
    name: 'Localization',
    meaning:
      'Adapt text, audio, controls and layout to each language and region.',
  },
  {
    related: { section: 'design', id: 'ux-principles-progressive-disclosure' },
    name: 'Progressive disclosure',
    meaning:
      'Show a weapon’s basic stats first and reveal detailed modifiers on demand.',
  },
  {
    related: { section: 'design', id: 'ux-principles-visual-hierarchy' },
    name: 'Visual hierarchy',
    meaning:
      'Let a lethal warning outrank optional loot through size, placement and contrast.',
  },
  {
    related: { section: 'design', id: 'layout-proximity-grouping' },
    name: 'Gestalt principles',
    meaning:
      'Group items by shape, spacing or a shared frame for quick scanning.',
  },
  {
    related: { section: 'design', id: 'ux-principles-fitts-s-law' },
    name: 'Fitts’s law',
    meaning: 'Large, nearby targets are easier to point at.',
  },
  {
    related: { section: 'design', id: 'ux-principles-hick-s-law' },
    name: 'Hick’s law',
    meaning: 'More unfamiliar choices can slow a decision.',
  },
  {
    related: { section: 'design', id: 'ux-principles-recognition-over-recall' },
    name: 'Recognition over recall',
    meaning:
      'Show a visible move list or recipe instead of requiring players to recall every input.',
  },
  {
    name: 'Consistency / standards',
    meaning:
      'Keep actions consistent across menus and match button prompts to the controls.',
  },
  {
    related: { section: 'design', id: 'ux-principles-mental-models' },
    name: 'Mental model',
    meaning: 'How a player expects a rule to work, like ice being slippery.',
  },
];
