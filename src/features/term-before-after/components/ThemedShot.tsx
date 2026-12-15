import Image from 'next/image';

import type { ThemedImage } from '@/types/vocabulary.types';

import { shotSizes } from '../data/compare.config';

type Props = { image: ThemedImage; alt: string; isPriority?: boolean };

export function ThemedShot({ image, alt, isPriority = false }: Props) {
  return (
    <>
      <Image
        src={image.light}
        alt={alt}
        fill
        sizes={shotSizes}
        priority={isPriority}
        className="object-cover object-top dark:hidden"
      />
      <Image
        src={image.dark}
        alt={alt}
        fill
        sizes={shotSizes}
        priority={isPriority}
        className="hidden object-cover object-top dark:block"
      />
    </>
  );
}
