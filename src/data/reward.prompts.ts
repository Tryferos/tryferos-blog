import type { ScenePass } from '@/types/reward-scene.types';
import type { RewardScene } from '@/types/vocabulary.types';

export const rewardPrompts: Record<RewardScene, Record<ScenePass, string>> = {
  'order-completed': {
    before:
      'Upon order completion, pop confetti and play a sound for the confetti and for success.',
    after: `Celebrate the completed action, not the button press, when the order confirmation appears.

Confetti rain from above: sparse and small, fading over their lifetime. Play a success chime with a shimmer.`,
  },
};

export const rewardKeywords: Record<RewardScene, string[]> = {
  'order-completed': [
    'Confetti rain',
    'Sparse and small',
    'Fading over their lifetime',
  ],
};
