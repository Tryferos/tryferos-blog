import { Column } from '@/components/shared/Column';
import { orderExample } from '@/data/order.example';

import { OrderItemRow } from '../OrderItemRow.shared';
import { PayButton } from '../PayButton.shared';
import { StoreMark } from './StoreMark.shared';
import { WebField } from './WebField';
import { WebTotals } from './WebTotals';

export function WebCheckout() {
  return (
    <div
      data-part="checkout"
      className="absolute inset-0 grid grid-cols-5 opacity-0"
    >
      <div className="col-span-3 p-5">
        <Column gap="sm">
          <StoreMark />
          <WebField label="Contact" value={orderExample.email} />
          <WebField label="Ship to" value={orderExample.address} />
          <WebField
            label="Card"
            value={orderExample.card}
            trailing={orderExample.expiry}
          />
          <PayButton
            label={`Pay ${orderExample.total}`}
            doneLabel="Paid"
            className="h-7 rounded-md text-2xs"
          />
        </Column>
      </div>
      <div className="col-span-2 border-l bg-muted/60 p-5">
        <Column gap="sm">
          <p className="text-xs font-semibold">Order summary</p>
          {orderExample.items.map(item => (
            <OrderItemRow key={item.name} item={item} />
          ))}
          <WebTotals />
        </Column>
      </div>
    </div>
  );
}
