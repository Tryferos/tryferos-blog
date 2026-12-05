'use client';

import { IconTool } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';

type Props = { sectionId: string };

export function InstallManuallyButton({ sectionId }: Props) {
  return (
    <Button
      size="pill"
      variant="outline"
      onClick={() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <IconTool data-icon="inline-start" />
      Install manually
    </Button>
  );
}
