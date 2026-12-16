import { Column } from '@/components/shared/Column';
import { Separator } from '@/components/ui/Separator';
import { orderExample } from '@/data/order.example';

export function WebTotals() {
  return (
    <Column gap="sm">
      <Separator />
      <p className="flex justify-between text-muted-foreground">
        Shipping
        <span>Free</span>
      </p>
      <p className="flex justify-between text-xs font-semibold">
        Total
        <span>{orderExample.total}</span>
      </p>
    </Column>
  );
}
