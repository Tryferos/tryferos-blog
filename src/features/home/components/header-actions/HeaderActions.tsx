'use client';

import { IconSparkles } from '@tabler/icons-react';
import { toast } from 'sonner';

import { LintRulesPopover } from './LintRulesPopover';
import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';

export function HeaderActions() {
  return (
    <Row gap="sm" wrap>
      <Button size="pill" onClick={announceComingSoon}>
        <IconSparkles data-icon="inline-start" />
        Get skill
      </Button>
      <LintRulesPopover />
    </Row>
  );
}

function announceComingSoon() {
  toast('Not done yet. Check back soon!');
}
