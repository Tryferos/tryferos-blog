'use client';

import { IconChecklist, IconSparkles } from '@tabler/icons-react';
import { toast } from 'sonner';

import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';

export function HeaderActions() {
  return (
    <Row gap="sm" className="mt-8 flex-wrap">
      <Button size="pill" onClick={announceComingSoon}>
        <IconSparkles data-icon="inline-start" />
        Get skill
      </Button>
      <Button size="pill" variant="outline" onClick={announceComingSoon}>
        <IconChecklist data-icon="inline-start" />
        Get lint rules
      </Button>
    </Row>
  );
}

function announceComingSoon() {
  toast('Not done yet. Check back soon!');
}
