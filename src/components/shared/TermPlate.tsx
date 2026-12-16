import { RewardScene } from '@/components/reward-scene/RewardScene.shared';
import type { RewardScene as RewardSceneSlug } from '@/types/vocabulary.types';

type Props = { href: string; scene?: RewardSceneSlug };

export function TermPlate({ href, scene }: Props) {
  if (scene !== undefined) return <RewardScene scene={scene} device="web" />;
  return (
    <div className="relative aspect-5/3 w-full overflow-hidden rounded-lg bg-plate-paper">
      <svg
        viewBox="0 0 120 72"
        aria-hidden
        className="absolute inset-0 size-full font-sans"
      >
        <use href={href} />
      </svg>
    </div>
  );
}
