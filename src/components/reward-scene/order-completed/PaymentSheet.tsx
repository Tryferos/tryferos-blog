import { Column } from '@/components/shared/Column';
import { orderExample } from '@/data/order.example';

import { PayButton } from '../PayButton.shared';
import { SheetRow } from './SheetRow';
import { StoreMark } from './StoreMark.shared';

export function PaymentSheet() {
  return (
    <>
      <div
        data-part="backdrop"
        className="absolute inset-0 bg-black/40 opacity-0"
      />
      <div
        data-part="sheet"
        className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-background p-3 opacity-0 shadow-lg"
      >
        <Column gap="sm">
          <span className="mx-auto h-1 w-8 rounded-full bg-foreground/15" />
          <StoreMark />
          <SheetRow label="Card" value={orderExample.card} />
          <SheetRow label="Ship to" value={orderExample.address} />
          <SheetRow label="Total" value={orderExample.total} isStrong />
          <PayButton
            label={`Pay ${orderExample.total}`}
            doneLabel="Done"
            className="h-7 rounded-full"
          />
        </Column>
      </div>
    </>
  );
}
