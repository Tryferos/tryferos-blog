import { Row } from '@/components/shared/Row';
import { cn } from 'cn';

type Props = { label: string; value: string; isStrong?: boolean };

export function SheetRow({ label, value, isStrong = false }: Props) {
  return (
    <Row gap="sm" className="justify-between">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className={cn('text-right', isStrong && 'font-semibold')}>
        {value}
      </span>
    </Row>
  );
}
