import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { orderExample } from '@/data/order.example';

import { OrderItemRow } from '../OrderItemRow.shared';

export function MobileBag() {
  return (
    <div
      data-part="bag"
      className="absolute inset-x-3 top-2 bottom-4 opacity-0"
    >
      <Column gap="sm">
        <p className="text-sm font-semibold">Bag</p>
        {orderExample.items.map(item => (
          <OrderItemRow key={item.name} item={item} compact />
        ))}
        <Separator />
        <p className="flex justify-between font-semibold">
          Total
          <span>{orderExample.total}</span>
        </p>
      </Column>
      <span className="absolute inset-x-0 bottom-0 flex h-7 items-center justify-center rounded-full bg-foreground font-semibold text-background">
        Checkout
      </span>
    </div>
  );
}
