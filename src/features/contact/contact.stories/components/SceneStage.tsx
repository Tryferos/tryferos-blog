import { useEffect, useSyncExternalStore } from 'react';

import { Column } from '@/components/shared/Column';
import { PageMain } from '@/components/shared/PageMain';
import { LetterDesk } from '../../components/letter-form/LetterDesk.shared';
import { LetterSent } from '../../components/letter-sent/LetterSent.shared';
import { sampleLetter } from '../lib/sample-letter';
import type { createScenePlayer } from '../lib/scene-player';
import type { SceneMotion } from '../types/scene-player.types';
import { PlaybackBar } from './PlaybackBar';

const signedOn = new Date('2026-12-22');
const idleCourier = {
  onSign: () => Promise.resolve(),
  onReturned: () => Promise.resolve(),
  onDelivered: () => Promise.resolve(),
};

type Props = SceneMotion & {
  player: ReturnType<typeof createScenePlayer>;
  tuning: Record<string, number>;
};

export function SceneStage({ scope, animate, player, tuning }: Props) {
  const scene = useSyncExternalStore(player.subscribe, player.read);
  const { isAtEnd, glance } = scene;

  useEffect(() => player.mount({ scope, animate }), [player, scope, animate]);

  return (
    <Column className="relative min-h-dvh w-full overflow-clip">
      <div aria-hidden className="h-18 shrink-0" />
      <PageMain topSpace="lg">
        <div className={isAtEnd ? 'invisible' : undefined}>
          <LetterDesk
            sceneRef={scope}
            isSending
            isShipping
            signedOn={signedOn}
            glance={glance}
            courier={idleCourier}
            draft={sampleLetter}
          />
        </div>
      </PageMain>
      {isAtEnd && (
        <Column className="absolute inset-0">
          <div aria-hidden className="h-18 shrink-0" />
          <PageMain topSpace="lg" className="flex flex-col">
            <LetterSent
              onWriteAnother={() => {
                player.seek(0);
              }}
            />
          </PageMain>
        </Column>
      )}
      <PlaybackBar scene={scene} player={player} tuning={tuning} />
    </Column>
  );
}
