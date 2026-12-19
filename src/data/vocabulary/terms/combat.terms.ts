import type { Term } from '@/types/vocabulary.types';

export const combatTerms: Term[] = [
  {
    name: 'Hitbox vs hurtbox',
    meaning: 'A hitbox delivers a hit. A hurtbox receives it.',
  },
  {
    name: 'Startup, active frames and recovery',
    meaning:
      'An attack winds up, can hit for a few frames, then takes time to recover.',
  },
  {
    id: 'game-feel-animation-cancelling',
    name: 'Animation cancelling / cancel window',
    meaning:
      'Allow a second move to interrupt the first during a defined window.',
  },
  {
    id: 'game-feel-hitstop',
    name: 'Hitstop',
    meaning: 'Pause briefly on impact to give a hit weight.',
    related: { section: 'game', id: 'combat-hitstun-stagger' },
  },
  {
    name: 'Hitstun / stagger',
    meaning: 'Hitstun briefly restricts the target’s actions after a hit.',
  },
  {
    name: 'Knockback',
    meaning: 'Push the target away from the impact.',
  },
  {
    name: 'Invincibility frames (i-frames)',
    meaning:
      'A short part of a dodge or recovery when specified attacks cannot deal damage.',
  },
  {
    name: 'Block, parry and armour',
    meaning:
      'Block to reduce damage, parry to deflect a hit or use armour to resist interruption.',
  },
  {
    name: 'Combo / chain',
    meaning:
      'Link attacks so the next hit connects before the opponent can recover.',
  },
  {
    name: 'Hitscan vs projectile',
    meaning:
      'Hitscan checks the aim line instantly. A projectile travels over time.',
  },
  {
    name: 'Recoil vs spread',
    meaning: 'Recoil moves your aim. Spread scatters shots around it.',
  },
  {
    name: 'Cooldown and resource cost',
    meaning:
      'A dash spends 20 stamina and recharges after two seconds. A failed attempt spends nothing.',
  },
  {
    name: 'Status effects / buffs and debuffs',
    meaning: 'Buffs strengthen a character. Debuffs weaken them.',
  },
  {
    id: 'game-feel-readability-telegraphing',
    name: 'Readability vs telegraphing',
    meaning:
      'Clear visuals show what’s happening. A warning cues what’s coming next.',
  },
];
