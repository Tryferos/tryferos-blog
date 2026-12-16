'use client';

import { useState } from 'react';

import { Column } from '@/components/shared/Column';
import { CopySnippet } from '@/components/shared/CopySnippet';
import { Grid } from '@/components/shared/Grid';
import { rewardPrompts } from '@/data/reward.prompts';
import { sceneDevices, scenePasses } from '@/data/scene.devices';
import type { RewardScene } from '@/types/vocabulary.types';

import { PromptKeywords } from './PromptKeywords';
import { SceneExample } from './SceneExample';

type Props = { scene: RewardScene };

export function SceneExamples({ scene }: Props) {
  const [isMuted, setIsMuted] = useState(false);
  const toggleMute = () => {
    setIsMuted(muted => !muted);
  };

  return (
    <Column gap="2xl">
      {sceneDevices.map(device => (
        <Column key={device.slug} gap="md" render={<section />}>
          <h2 className="text-2xl font-semibold">{device.label}</h2>
          <Grid gap="lg" className="items-start lg:grid-cols-2">
            {scenePasses.map(pass => (
              <SceneExample
                key={pass.slug}
                scene={scene}
                device={device.slug}
                pass={pass.slug}
                label={pass.label}
                isMuted={isMuted}
                onToggleMute={toggleMute}
              />
            ))}
          </Grid>
        </Column>
      ))}
      <Column gap="md" render={<section />}>
        <h2 className="text-2xl font-semibold">Prompts</h2>
        <Grid gap="lg" className="items-start lg:grid-cols-2">
          {scenePasses.map(pass => (
            <CopySnippet
              key={pass.slug}
              title={`${pass.label} prompt`}
              text={rewardPrompts[scene][pass.slug]}
            />
          ))}
        </Grid>
      </Column>
      <PromptKeywords scene={scene} />
    </Column>
  );
}
