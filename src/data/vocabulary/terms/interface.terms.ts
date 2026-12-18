import type { Term } from '@/types/vocabulary.types';

export const interfaceTerms: Term[] = [
  {
    name: 'Heads-up display (HUD)',
    meaning:
      'Information over the action, like health, score or ammo. Decide what stays visible and what appears only when it changes.',
  },
  {
    name: 'Health and stamina bars',
    meaning:
      'Show how much damage a character can take and how much effort remains. Distinguish the bars with icons as well as colour.',
  },
  {
    name: 'Damage numbers',
    meaning:
      'Brief values near a hit show damage dealt. Group rapid hits and let people reduce visual clutter.',
  },
  {
    name: 'Pause menu',
    meaning:
      'Offer resume, settings and exit. Explain whether play continues behind the menu in an online session.',
  },
  {
    name: 'Inventory grid and hotbar',
    meaning:
      'Arrange possessions in slots. Put frequently used items on a short strip with direct bindings.',
  },
  {
    name: 'Radial menu',
    meaning:
      'Arrange actions around a centre point. A stick direction selects a wedge and releasing can confirm the choice.',
  },
  {
    name: 'Reticle / crosshair',
    meaning:
      'Aiming mark that can expand with weapon spread or change shape when a target is in range.',
  },
  {
    name: 'Objective tracker',
    meaning:
      'Show the active task and its progress. Update the count when a goal changes and clear it on completion.',
  },
  {
    id: 'fun-diegetic-ui',
    name: 'Diegetic, non-diegetic, spatial and meta UI',
    meaning:
      'Compare a gauge on a suit, a HUD bar, a floating world marker and a red screen edge that conveys the character’s pain.',
  },
  {
    id: 'interface-minimap-compass',
    name: 'Minimap vs compass',
    meaning:
      'A minimap shows nearby space. A compass shows bearings. Choose whether the map rotates with the player.',
  },
  {
    id: 'interface-waypoints-markers',
    name: 'Waypoints and markers',
    meaning:
      'A waypoint marks a destination. Other markers can flag danger or allies. Use edge arrows for off-screen targets.',
  },
  {
    name: 'Contextual prompts',
    meaning:
      'Show a prompt when an action is available. Reflect range, aim and current bindings, and explain why a locked action is unavailable.',
  },
  {
    id: 'interface-focus-states-controller-navigation',
    related: { section: 'design', id: 'components-focus-rings' },
    name: 'Focus and controller navigation',
    meaning:
      'Highlight the selected item. Define where each direction moves and where focus returns after a panel closes.',
  },
  {
    id: 'interface-safe-area-overscan',
    name: 'Safe area vs overscan',
    meaning:
      'Inset essential UI to avoid cropped TV edges, phone notches and rounded corners. Overscan is the cropping some displays apply.',
  },
  {
    name: 'Localization',
    meaning:
      'Adapt dialogue, plural forms, audio, input glyphs, reading direction and subtitle timing to each locale.',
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
      'Group similar items by shape, proximity or a shared frame so players can scan a crowded inventory.',
  },
  {
    related: { section: 'design', id: 'ux-principles-fitts-s-law' },
    name: 'Fitts’s law',
    meaning:
      'Large, nearby targets are easier to point at. Directional controller navigation depends on focus order too.',
  },
  {
    related: { section: 'design', id: 'ux-principles-hick-s-law' },
    name: 'Hick’s law',
    meaning:
      'Choosing among similar unfamiliar actions can take longer. Group related abilities without hiding frequent ones.',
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
      'Keep actions consistent across menus, respect platform conventions and update button glyphs after remapping.',
  },
  {
    related: { section: 'design', id: 'ux-principles-mental-models' },
    name: 'Mental model',
    meaning:
      'A player’s expectation of how a rule works, like expecting ice to be slippery before stepping on it.',
  },
];
