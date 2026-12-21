'use client';

import { domMax, LazyMotion } from 'motion/react';

import { Row } from '@/components/shared/Row';
import { mascotCast } from '../data/mascot.cast';
import { PlayfulMascot } from './PlayfulMascot';

export function MascotStage() {
  return (
    <LazyMotion features={domMax}>
      <Row render={<ul />} gap="xl" wrap className="justify-center">
        {mascotCast.map(mascot => (
          <PlayfulMascot key={mascot.kind} {...mascot} />
        ))}
      </Row>
    </LazyMotion>
  );
}
