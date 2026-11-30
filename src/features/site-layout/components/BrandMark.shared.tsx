import Image from 'next/image';

import { siteIcon } from '@/data/site.config';
import { cn } from '@/lib/utils';

type Props = { className?: string };

export function BrandMark({ className }: Props) {
  return (
    <Image
      src={siteIcon}
      alt=""
      width={34}
      height={34}
      className={cn('size-8.5 shrink-0', className)}
    />
  );
}
