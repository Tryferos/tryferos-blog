'use client';

import { LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useState } from 'react';

import { IllustrationMembrane } from './IllustrationMembrane';
import { thumbnailSizes } from '@/data/article-illustration.sizes';
import {
  illustrationHidden,
  illustrationRevealTransition,
  illustrationShown,
} from '@/data/motion.tokens';
import type { Article } from '@/types/content.types';

type Props = {
  illustration: Article['illustration'];
  sizes: string;
  isBlueprint?: boolean;
};

export function ArticleIllustration({
  illustration,
  sizes,
  isBlueprint = false,
}: Props) {
  const { resolvedTheme } = useTheme();
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement>();
  const isLoaded = loadedImage !== undefined;

  return (
    <LazyMotion features={domAnimation}>
      {!isBlueprint && (
        <Image
          src={illustration.src}
          alt=""
          sizes={thumbnailSizes}
          loading="eager"
          decoding="sync"
          placeholder="blur"
          className="absolute inset-0 size-full scale-110 bg-right! object-cover object-right"
        />
      )}
      <m.div
        initial={illustrationHidden}
        animate={isLoaded ? illustrationShown : illustrationHidden}
        transition={illustrationRevealTransition}
        className={isBlueprint ? 'relative [&_canvas]:scale-100' : 'relative'}
      >
        <Image
          src={illustration.src}
          alt={illustration.alt}
          sizes={sizes}
          loading="eager"
          onLoad={event => {
            setLoadedImage(event.currentTarget);
          }}
          className={
            isBlueprint
              ? 'h-auto w-full'
              : 'aspect-2/1 w-full scale-110 object-cover object-right lg:aspect-3/1'
          }
        />
        {loadedImage && (
          <IllustrationMembrane key={resolvedTheme} image={loadedImage} />
        )}
      </m.div>
    </LazyMotion>
  );
}
