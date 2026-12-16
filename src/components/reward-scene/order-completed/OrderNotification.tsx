import { Row } from '@/components/shared/Row';
import { orderExample } from '@/data/order.example';

export function OrderNotification() {
  return (
    <div
      data-part="banner"
      className="absolute inset-x-1.5 top-0 rounded-xl border bg-background/95 p-2 shadow-lg"
    >
      <Row gap="sm">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-foreground text-3xs font-semibold text-background">
          {orderExample.store.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex justify-between text-3xs">
            <span className="font-semibold">{orderExample.store}</span>
            <span className="text-muted-foreground">now</span>
          </p>
          <p className="font-medium">Order {orderExample.number} confirmed</p>
          <p className="text-3xs text-muted-foreground">
            {orderExample.arrival}
          </p>
        </div>
      </Row>
    </div>
  );
}
