import {
  IconClock,
  IconDots,
  IconStack2,
  IconUsers,
  IconVideo,
} from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { IconButton } from '@/components/shared/IconButton';
import { Row } from '@/components/shared/Row';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';

export function MeetingInvite() {
  return (
    <Card>
      <Card.Header>
        <Row gap="sm" className="items-center">
          <IconStack2 className="size-5 text-primary" />
          <span className="font-medium">Examply</span>
        </Row>
        <Card.Action>
          <Badge variant="soft">Today</Badge>
        </Card.Action>
      </Card.Header>
      <Separator />
      <Card.Content>
        <Column gap="md">
          <Row gap="md" className="items-center">
            <div className="grid w-12 shrink-0 justify-items-center overflow-hidden rounded-lg border">
              <span className="w-full bg-accent text-center text-xs leading-5 font-semibold text-accent-foreground">
                JUN
              </span>
              <span className="font-header text-xl leading-7 font-semibold">
                18
              </span>
            </div>
            <Column gap="xs">
              <Card.Title>Design review</Card.Title>
              <Card.Description>Thursday, June 18</Card.Description>
            </Column>
          </Row>
          <Column gap="sm">
            <Row gap="sm" className="items-center">
              <IconClock className="size-4 text-muted-foreground" />
              10:00 – 10:30 AM
            </Row>
            <Row gap="sm" className="items-center">
              <IconUsers className="size-4 text-muted-foreground" />4 attendees
            </Row>
          </Column>
        </Column>
      </Card.Content>
      <Card.Footer>
        <Row gap="sm" className="w-full">
          <Button className="flex-1">
            <IconVideo data-icon="inline-start" />
            Join meeting
          </Button>
          <IconButton variant="outline" tooltip="More options">
            <IconDots />
          </IconButton>
        </Row>
      </Card.Footer>
    </Card>
  );
}
