import type { PromptKeyword, ScenePass } from '@/types/reward-scene.types';
import type { RewardScene } from '@/types/vocabulary.types';

export const rewardPrompts: Record<RewardScene, Record<ScenePass, string>> = {
  'order-completed': {
    before:
      'Upon order completion, pop confetti and play a sound for the confetti and for success.',
    after: `Celebrate the completed action, not the button press, when the order confirmation appears.

Confetti rain from above: sparse and small, fading over their lifetime. Play a success chime with a shimmer.`,
  },
};

export const rewardKeywords: Record<RewardScene, PromptKeyword[]> = {
  'order-completed': [
    {
      word: 'Confetti rain',
      instead: 'Pop confetti',
      effect: 'Pieces fall from above instead of bursting from one point.',
    },
    {
      word: 'Sparse and small',
      effect:
        'Fewer, tiny pieces that decorate the screen instead of covering it.',
    },
    {
      word: 'Fading over their lifetime',
      effect: 'Pieces disappear while they fall instead of all at the end.',
    },
  ],
};
