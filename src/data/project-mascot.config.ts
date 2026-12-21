export const projectMascots = {
  codebase: 'codebase',
  vocabulary: 'vocabulary',
  travel: 'travel',
  linter: 'linter',
  skills: 'skills',
} as const;

export const mascotMoods = {
  idle: 'idle',
  fidgeting: 'fidgeting',
  interested: 'interested',
  pressed: 'pressed',
  held: 'held',
  excited: 'excited',
  sleeping: 'sleeping',
} as const;

export const mascotPhases = {
  idle: 'idle',
  fidgeting: 'fidgeting',
  lingering: 'lingering',
  sleeping: 'sleeping',
  interested: 'interested',
  pressed: 'pressed',
  held: 'held',
  excited: 'excited',
  excitedWhileHovered: 'excitedWhileHovered',
} as const;

export const mascotEvents = {
  hover: 'hover',
  unhover: 'unhover',
  press: 'press',
  release: 'release',
  click: 'click',
  lift: 'lift',
  drop: 'drop',
  settle: 'settle',
} as const;

export const mascotBodyClassNames = {
  codebase: 'text-mascot-codebase',
  vocabulary: 'text-mascot-vocabulary',
  travel: 'text-mascot-travel',
  linter: 'text-mascot-linter',
  skills: 'text-mascot-skills',
};

export const mascotOrder = {
  codebase: 0,
  vocabulary: 1,
  skills: 2,
  travel: 3,
  linter: 4,
};
