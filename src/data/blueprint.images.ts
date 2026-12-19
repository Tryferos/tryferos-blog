const dimensions = { width: 1440, height: 960 };

export const blueprintShareImages = {
  comments: '/blueprints/comments.png',
  nameConditions: '/blueprints/name-conditions.png',
};

export const blueprintImages = {
  comments: { ...dimensions, src: '/blueprints/comments.svg' },
  nameConditions: { ...dimensions, src: '/blueprints/name-conditions.svg' },
  design: { ...dimensions, src: '/blueprints/design.svg' },
  game: { ...dimensions, src: '/blueprints/game.svg' },
  illustration: { ...dimensions, src: '/blueprints/illustration.svg' },
  gamification: { ...dimensions, src: '/blueprints/gamification.svg' },
};
