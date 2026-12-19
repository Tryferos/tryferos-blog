import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { orderExample } from '@/data/order.example';

import { CheckMark } from '../CheckMark.shared';
import { OrderItemRow } from '../OrderItemRow.shared';
import { OrderTracker } from './OrderTracker';

export function MobileOrderStatus() {
  return (
    <div data-part="status" className="absolute inset-x-3 top-19 bottom-0">
      <Column gap="sm">
        <Row data-part="reveal" gap="xs" className="items-center">
          <span className="flex size-5 items-center justify-center rounded-full bg-reward-success text-white">
            <CheckMark part="success-check" className="size-3" />
          </span>
          <p className="text-xs font-semibold">Order confirmed</p>
        </Row>
        <p data-part="reveal" className="text-3xs text-muted-foreground">
          {orderExample.number} · {orderExample.arrival}
        </p>
        <OrderTracker />
        <div data-part="reveal" className="rounded-lg border p-2">
          <Column gap="sm">
            {orderExample.items.map(item => (
              <OrderItemRow key={item.name} item={item} compact />
            ))}
          </Column>
        </div>
      </Column>
    </div>
  );
}
