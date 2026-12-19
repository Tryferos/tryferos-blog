'use client';

import { useState, type CSSProperties } from 'react';

import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Tabs } from '@/components/ui/Tabs';
import { sceneMotion } from '@/data/motion.tokens';
import { sceneDevices, scenePasses } from '@/data/scene.devices';
import { playSound } from '@/lib/sounds';
import type { RewardScene } from '@/types/vocabulary.types';

import { PromptKeywords } from './PromptKeywords';
import { SceneExample } from './SceneExample';

const deviceKeyStyle: CSSProperties & Record<'--key-travel', string> = {
  '--key-travel': `${String(sceneMotion.press.travelPixels)}px`,
};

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
            if (!isMuted) playSound('viewChanged');
          }}
        >
          <Column gap="md">
            <Row gap="md" className="flex-wrap items-center justify-between">
              <h2 className="text-2xl font-semibold">Examples</h2>
              <Tabs.List variant="playback" aria-label="Example device">
                {sceneDevices.map(device => (
                  <Tabs.Trigger
                    key={device.slug}
                    value={device.slug}
                    size="playback"
                    style={deviceKeyStyle}
                  >
                    <device.icon aria-hidden />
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
      <PromptKeywords scene={scene} position={1} />
    </Column>
  );
}
