import { Bubble } from '@/components/ui/Bubble';

export function ConnectBubble() {
  return (
    <Bubble aria-hidden className="max-w-none">
      <Bubble.Content size="sm" className="relative w-max overflow-visible">
        Let’s Connect!
        <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 rounded-xs bg-primary" />
      </Bubble.Content>
    </Bubble>
  );
}
