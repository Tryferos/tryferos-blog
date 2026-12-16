import { Row } from '@/components/shared/Row';
import { orderExample } from '@/data/order.example';

export function StoreMark() {
  return (
    <div className="text-xs font-semibold">
      <Row gap="xs" className="items-center">
        <span className="flex size-4 items-center justify-center rounded-sm bg-foreground text-3xs text-background">
          {orderExample.store.charAt(0)}
        </span>
        {orderExample.store}
      </Row>
    </div>
  );
}
