import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { orderExample } from '@/data/order.example';

import { CheckMark } from '../CheckMark.shared';
import { OrderItemRow } from '../OrderItemRow.shared';

export function WebConfirmation() {
  return (
    <div
      data-part="confirmation"
      className="absolute inset-0 grid place-items-center px-5 text-center"
    >
      <Column gap="sm" className="items-center">
        <span
          data-part="reveal"
          className="flex size-8 items-center justify-center rounded-full bg-reward-success text-white"
        >
          <CheckMark part="success-check" className="size-4" />
        </span>
        <p data-part="reveal" className="text-sm font-semibold">
          Thanks, {orderExample.customer}!
        </p>
        <p data-part="reveal" className="text-muted-foreground">
          Order {orderExample.number} is confirmed. Your receipt is on its way.
        </p>
        <div
          data-part="reveal"
          className="w-64 rounded-lg border p-3 text-left"
        >
          <Column gap="sm">
            {orderExample.items.map(item => (
              <OrderItemRow key={item.name} item={item} />
            ))}
            <Separator />
            <p className="font-medium">{orderExample.arrival}</p>
          </Column>
        </div>
        <span
          data-part="reveal"
          className="scene-track-order flex h-6 items-center rounded-md border px-3 font-medium"
        >
          Track order
        </span>
      </Column>
    </div>
  );
}
