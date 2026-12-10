'use client';

import { Row } from '@/components/shared/Row';
import { Label } from '@/components/ui/Label';
import { Switch } from '@/components/ui/Switch';
import { legacySiteUrl } from '@/data/site.config';

export function EraSwitch() {
  return (
    <div className="text-sm font-medium text-muted-foreground">
      <Row gap="sm" className="items-center justify-center">
        <span aria-hidden>Pre-AI</span>
        <Switch
          id="era-switch"
          defaultChecked
          onCheckedChange={isPostAi => {
            if (!isPostAi) window.location.assign(legacySiteUrl);
          }}
        />
        <Label htmlFor="era-switch">Post-AI</Label>
      </Row>
    </div>
  );
}
