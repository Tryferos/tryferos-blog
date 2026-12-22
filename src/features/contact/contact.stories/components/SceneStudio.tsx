import { useAnimate } from 'motion/react';
import { useState } from 'react';

import { createScenePlayer } from '../lib/scene-player';
import { SceneStage } from './SceneStage';

type Props = { tuning: Record<string, number> };

export function SceneStudio({ tuning }: Props) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [player] = useState(createScenePlayer);

  return (
    <SceneStage
      key={JSON.stringify(tuning)}
      scope={scope}
      animate={animate}
      player={player}
      tuning={tuning}
    />
  );
}
