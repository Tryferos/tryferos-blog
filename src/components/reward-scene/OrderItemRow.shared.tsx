import { Row } from '@/components/shared/Row';
import { cn } from 'cn';
import type { OrderItem } from '@/types/reward-scene.types';

type Props = { item: OrderItem; compact?: boolean };

export function OrderItemRow({ item, compact = false }: Props) {
  return (
    <Row gap={compact ? 'xs' : 'sm'} className="items-center">
      <span
        className={cn(
          'shrink-0 rounded-md',
          compact ? 'size-5' : 'size-6',
          item.tone,
        )}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{item.name}</p>
        <p className="flex justify-between text-3xs text-muted-foreground">
          {item.detail}
          {compact && <span>{item.price}</span>}
        </p>
      </div>
      {!compact && <span className="font-medium">{item.price}</span>}
    </Row>
  );
}
