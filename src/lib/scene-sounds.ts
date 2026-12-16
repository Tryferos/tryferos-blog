import { playSound } from '@/lib/sounds';
import { playSparkle } from '@/lib/sparkle-sound';
import type { SceneSound } from '@/types/reward-scene.types';

const players: Record<SceneSound, () => void> = {
  confetti: playSparkle,
  confettiPop: () => {
    playSound('confettiPop');
  },
  orderSuccess: () => {
    playSound('orderSuccess');
  },
};

export function playSceneSound(sound: SceneSound) {
  players[sound]();
}
