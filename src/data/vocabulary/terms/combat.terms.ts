import type { Term } from '@/types/vocabulary.types';

export const combatTerms: Term[] = [
  {
    name: 'Hitbox vs hurtbox',
    meaning:
      'An attack’s hitbox checks for contact with a target’s vulnerable hurtbox. Display both in debug view to check reach.',
  },
  {
    name: 'Startup, active frames and recovery',
    meaning:
      'An attack winds up, can connect during its active window, then recovers. Try 200 ms, 100 ms and 300 ms respectively.',
  },
  {
    id: 'game-feel-animation-cancelling',
    name: 'Animation cancelling / cancel window',
    meaning:
      'Allow a second move to interrupt the first during a defined window. Specify whether the interrupt also stops damage or recovery.',
  },
  {
    id: 'game-feel-hitstop',
    name: 'Hitstop',
    meaning:
      'Pause the attacker, target or world briefly on contact to give a hit weight. Decide whether inputs still buffer.',
    related: { section: 'game', id: 'combat-hitstun-stagger' },
  },
  {
    name: 'Hitstun / stagger',
    meaning:
      'Hitstun briefly restricts the target’s actions after a hit. A stagger can interrupt a move after enough impact builds up.',
  },
  {
    name: 'Knockback',
    meaning:
      'Push the target away from the impact. Specify distance, direction, resistance and what happens against walls.',
  },
  {
    name: 'Invincibility frames (i-frames)',
    meaning:
      'A short part of a dodge or recovery when specified attacks cannot deal damage. Decide whether contact still pushes the player.',
  },
  {
    name: 'Block, parry and armour',
    meaning:
      'Block to reduce incoming damage. Time a parry to deflect an attack. Armour can reduce damage or protect a move from interruption.',
  },
  {
    name: 'Combo / chain',
    meaning:
      'Link attacks so the next hit connects before the opponent can recover. Define the timing and which moves can follow each other.',
  },
  {
    name: 'Hitscan vs projectile',
    meaning:
      'Hitscan tests the shot immediately. A projectile travels over time, so moving targets may require leading the shot.',
  },
  {
    name: 'Recoil vs spread',
    meaning:
      'Recoil kicks the weapon or view after firing. Spread varies the shot direction around the aim point. Tune how quickly each settles.',
  },
  {
    name: 'Cooldown and resource cost',
    meaning:
      'A dash spends 20 stamina and recharges after two seconds. A failed attempt spends nothing.',
  },
  {
    name: 'Status effects / buffs and debuffs',
    meaning:
      'A temporary effect changes a character’s state. Define duration, stacking and whether a second application refreshes or strengthens it.',
  },
  {
    id: 'game-feel-readability-telegraphing',
    name: 'Readability vs telegraphing',
    meaning:
      'Readability helps players understand a scene. A telegraph, such as a raised weapon or rising tone, warns them before an attack lands.',
  },
];
