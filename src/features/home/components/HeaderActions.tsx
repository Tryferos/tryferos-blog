import { IconChecklist, IconPlug, IconSparkles } from '@tabler/icons-react';

import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';

export function HeaderActions() {
  return (
    <Row gap="sm" className="mt-8 flex-wrap">
      <Button size="pill">
        <IconPlug data-icon="inline-start" />
        Install MCP
      </Button>
      <Button size="pill" variant="outline">
        <IconSparkles data-icon="inline-start" />
        Get skills
      </Button>
      <Button size="pill" variant="outline">
        <IconChecklist data-icon="inline-start" />
        Get lint rules
      </Button>
    </Row>
  );
}
