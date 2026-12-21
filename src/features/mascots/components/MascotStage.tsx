'use client';

import { domMax, LazyMotion } from 'motion/react';

import { Row } from '@/components/shared/Row';
import { useVisitKey } from '@/hooks/useVisitKey';
import { mascotCast } from '../data/mascot.cast';
import { PlayfulMascot } from './PlayfulMascot';

export function MascotStage() {
  const visitKey = useVisitKey();

  return (
    <LazyMotion features={domMax}>
      <Row
        key={visitKey}
        render={<ul />}
        gap="xl"
        wrap
        className="justify-center"
      >
        {mascotCast.map(mascot => (
          <PlayfulMascot key={mascot.kind} {...mascot} />
        ))}
      </Row>
    </LazyMotion>
  );
}
