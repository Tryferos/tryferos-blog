import Image from 'next/image';

import type { ThemedImage } from '@/types/vocabulary.types';

import { exampleImageSizes } from '../data/example.config';

type Props = { image: ThemedImage; alt: string; isPriority?: boolean };

export function ThemedShot({ image, alt, isPriority = false }: Props) {
  return (
    <>
      <Image
        src={image.light}
        alt={alt}
        fill
        sizes={exampleImageSizes}
        priority={isPriority}
        className="object-cover object-top dark:hidden"
      />
      <Image
        src={image.dark}
        alt={alt}
        fill
        sizes={exampleImageSizes}
        priority={isPriority}
        className="hidden object-cover object-top dark:block"
      />
    </>
  );
}
