export const projectMascots = {
  codebase: 'codebase',
  vocabulary: 'vocabulary',
  travel: 'travel',
  linter: 'linter',
  skills: 'skills',
} as const;

export const mascotMoods = {
  idle: 'idle',
  interested: 'interested',
  excited: 'excited',
} as const;

export const mascotPhases = {
  idle: 'idle',
  interested: 'interested',
  excited: 'excited',
  excitedWhileHovered: 'excitedWhileHovered',
} as const;

export const mascotEvents = {
  hover: 'hover',
  unhover: 'unhover',
  press: 'press',
  settle: 'settle',
} as const;

export const mascotBodyClassNames = {
  codebase: 'fill-mascot-codebase',
  vocabulary: 'fill-mascot-vocabulary',
  travel: 'fill-mascot-travel',
  linter: 'fill-mascot-linter',
  skills: 'fill-mascot-skills',
};
