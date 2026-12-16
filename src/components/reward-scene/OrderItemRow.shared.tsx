import { Row } from '@/components/shared/Row';
import { cn } from 'cn';
import type { OrderItem } from '@/types/reward-scene.types';

type Props = { item: OrderItem };

export function OrderItemRow({ item }: Props) {
  return (
    <Row gap="sm" className="items-center">
      <span className={cn('size-6 shrink-0 rounded-md', item.tone)} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{item.name}</p>
        <p className="text-3xs text-muted-foreground">{item.detail}</p>
      </div>
      <span className="font-medium">{item.price}</span>
    </Row>
  );
}
