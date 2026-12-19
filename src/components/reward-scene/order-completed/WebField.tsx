import { Column } from '@/components/shared/Column';

type Props = { label: string; value: string; trailing?: string };

export function WebField({ label, value, trailing }: Props) {
  const hasTrailing = trailing !== undefined;
  return (
    <Column gap="xs">
      <span className="text-3xs text-muted-foreground">{label}</span>
      <span
        data-part="field"
        className="flex h-6 items-center justify-between rounded-md border bg-background px-2"
      >
        {value}
        {hasTrailing && (
          <span className="text-muted-foreground">{trailing}</span>
        )}
      </span>
    </Column>
  );
}
