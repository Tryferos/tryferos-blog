import { cn } from 'cn';

type Props = { termIds: string[]; visibleIds: Set<string> };

export function TermSquares({ termIds, visibleIds }: Props) {
  return (
    <span className="flex min-w-0 flex-1 flex-wrap gap-0.75">
      {termIds.map(id => (
        <span
          key={id}
          className={cn(
            'size-2.75 bg-plate-red nth-[3n]:-rotate-4 nth-[4n+1]:rotate-3',
            !visibleIds.has(id) && 'bg-plate-paper/20',
          )}
        />
      ))}
    </span>
  );
}
