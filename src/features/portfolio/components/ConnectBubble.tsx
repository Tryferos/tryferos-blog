import { Bubble } from '@/components/ui/Bubble';

export function ConnectBubble() {
  return (
    <Bubble variant="muted" aria-hidden className="max-w-none">
      <Bubble.Content className="relative w-max overflow-visible">
        Let’s Connect!
        <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rotate-45 bg-muted" />
      </Bubble.Content>
    </Bubble>
  );
}
