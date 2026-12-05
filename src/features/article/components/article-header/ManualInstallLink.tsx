import { IconTool } from '@tabler/icons-react';

import { buttonVariants } from '@/components/ui/Button';

type Props = { sectionId: string };

export function ManualInstallLink({ sectionId }: Props) {
  return (
    <a
      href={`#${sectionId}`}
      className={buttonVariants({ size: 'pill', variant: 'outline' })}
    >
      <IconTool data-icon="inline-start" />
      Manual install
    </a>
  );
}
