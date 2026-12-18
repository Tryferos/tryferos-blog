'use client';

import { useState } from 'react';

import { Column } from '@/components/shared/Column';
import { CopySnippet } from '@/components/shared/CopySnippet';
import { Grid } from '@/components/shared/Grid';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Tabs } from '@/components/ui/Tabs';
import { copySources } from '@/data/analytics.events';
import { rewardPrompts } from '@/data/reward.prompts';
import { sceneDevices, scenePasses } from '@/data/scene.devices';
import { playSound } from '@/lib/sounds';
import type { RewardScene } from '@/types/vocabulary.types';

import { PromptKeywords } from './PromptKeywords';
import { SceneExample } from './SceneExample';

const promptsPosition = 1;
const keywordsPosition = promptsPosition + 1;

type Props = { scene: RewardScene };

export function SceneExamples({ scene }: Props) {
  const [isMuted, setIsMuted] = useState(false);
  const toggleMute = () => {
    setIsMuted(muted => !muted);
  };

  return (
    <Column gap="2xl">
      <Reveal part="section" position={0} render={<section />}>
        <Tabs
          defaultValue={sceneDevices[0].slug}
          onValueChange={() => {
            playSound('viewChanged');
          }}
        >
          <Column gap="md">
            <Row gap="md" className="flex-wrap items-center justify-between">
              <h2 className="text-2xl font-semibold">Examples</h2>
              <Tabs.List>
                {sceneDevices.map(device => (
                  <Tabs.Trigger key={device.slug} value={device.slug}>
                    {device.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Row>
            {sceneDevices.map(device => (
              <Tabs.Content key={device.slug} value={device.slug}>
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
              </Tabs.Content>
            ))}
          </Column>
        </Tabs>
      </Reveal>
      <Column
        gap="md"
        render={
          <Reveal
            part="section"
            position={promptsPosition}
            render={<section />}
          />
        }
      >
        <h2 className="text-2xl font-semibold">Prompts</h2>
        <Grid gap="lg" className="items-start lg:grid-cols-2">
          {scenePasses.map(pass => (
            <CopySnippet
              key={pass.slug}
              title={`${pass.label} prompt`}
              text={rewardPrompts[scene][pass.slug]}
              source={copySources.scenePrompt}
            />
          ))}
        </Grid>
      </Column>
      <PromptKeywords scene={scene} position={keywordsPosition} />
    </Column>
  );
}
