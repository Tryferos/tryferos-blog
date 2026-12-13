import { Column } from '@/components/shared/Column';

export function SineSeparator() {
  return (
    <Column className="min-h-16 flex-1 justify-center">
      <div
        role="none"
        className="sine-separator relative left-1/2 w-dvw -translate-x-1/2 bg-border"
      />
    </Column>
  );
}
